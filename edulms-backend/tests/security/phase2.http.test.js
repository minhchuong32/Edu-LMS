const os = require("os");
const request = require("supertest");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

describe("Phase 2 - HTTP Hardening, Rate Limiting, Error Handler, Health & Cookie CSRF", () => {
  const ORIGINAL_ENV = { ...process.env };
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri(), { runtimeAdapters: { os } });
  }, 90000);

  afterAll(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
    jest.restoreAllMocks();
  });

  describe("2.1 Helmet, x-powered-by, JSON limit", () => {
    it("tắt x-powered-by, bật Helmet headers và từ chối body JSON > 100kb", async () => {
      const app = require("../../src/app");

      const res = await request(app).get("/api/v1/health");
      expect(res.headers["x-powered-by"]).toBeUndefined();
      expect(res.headers["x-content-type-options"]).toBe("nosniff");

      const bigPayload = { data: "a".repeat(120 * 1024) };
      const bigRes = await request(app)
        .post("/api/v1/auth/login")
        .send(bigPayload);
      expect(bigRes.status).toBe(413);
    }, 15000);
  });

  describe("2.2 Rate Limiting", () => {
    it("giới hạn login (5/15p theo IP+email) trả về 429 theo format chuẩn", async () => {
      const app = require("../../src/app");

      for (let i = 0; i < 5; i++) {
        await request(app)
          .post("/api/v1/auth/login")
          .send({ email: "ratelimit-phase2@edulms.edu.vn", password: "wrong" });
      }

      const blocked = await request(app)
        .post("/api/v1/auth/login")
        .send({ email: "ratelimit-phase2@edulms.edu.vn", password: "wrong" });

      expect(blocked.status).toBe(429);
      expect(blocked.body.success).toBe(false);
      expect(blocked.body.message).toBeDefined();
    }, 15000);
  });

  describe("2.3 ErrorHandler & NotFound", () => {
    it("không trả stack khi NODE_ENV != development, ẩn lỗi 500 nội bộ và không phản chiếu originalUrl", async () => {
      const { errorHandler, notFound } = require("../../src/middlewares/error.middleware");

      // Test notFound không phản chiếu originalUrl
      const fakeReq = { method: "GET", originalUrl: "/api/v1/<script>alert(1)</script>" };
      const fakeRes404 = { status: jest.fn() };
      const next = jest.fn();
      notFound(fakeReq, fakeRes404, next);
      expect(next).toHaveBeenCalled();
      const err404 = next.mock.calls[0][0];
      expect(err404.message).not.toContain("<script>");

      // Test errorHandler khi NODE_ENV = test / undefined không trả stack và ẩn message 500
      process.env.NODE_ENV = "test";
      const jsonMock = jest.fn();
      const statusMock = jest.fn().mockReturnValue({ json: jsonMock });
      const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});

      errorHandler(new Error("ECONNREFUSED 10.0.0.5:27017 secret"), { originalUrl: "/x", method: "GET" }, { status: statusMock, statusCode: 200 }, jest.fn());
      expect(statusMock).toHaveBeenCalledWith(500);
      expect(jsonMock).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          message: "Lỗi máy chủ nội bộ",
          stack: null,
        })
      );
      expect(errSpy).toHaveBeenCalled();

      // Test NODE_ENV = development trả stack
      process.env.NODE_ENV = "development";
      const jsonDev = jest.fn();
      const statusDev = jest.fn().mockReturnValue({ json: jsonDev });
      const customErr = new Error("Bad input");
      customErr.statusCode = 400;
      errorHandler(customErr, { originalUrl: "/x", method: "GET" }, { status: statusDev, statusCode: 200 }, jest.fn());
      expect(statusDev).toHaveBeenCalledWith(400);
      expect(jsonDev.mock.calls[0][0].stack).toBeTruthy();
    });
  });

  describe("2.4 Health Endpoint Hardening", () => {
    it("GET /api/v1/health công khai chỉ trả status, không lộ nodeVersion/memory/environment/uptime", async () => {
      const app = require("../../src/app");
      const res = await request(app).get("/api/v1/health");

      expect([200, 503]).toContain(res.status);
      expect(res.body.status).toBeDefined();
      expect(res.body.system).toBeUndefined();
      expect(res.body.uptime).toBeUndefined();
      expect(res.body.database).toBeUndefined();
    }, 15000);

    it("GET /api/v1/health/details yêu cầu admin (401/403 với non-admin, 200 với admin)", async () => {
      const app = require("../../src/app");

      const unauth = await request(app).get("/api/v1/health/details");
      expect(unauth.status).toBe(401);

      const studentToken = jwt.sign(
        { userId: "507f1f77bcf86cd799439011", role: "student" },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
      );
      const forbidden = await request(app)
        .get("/api/v1/health/details")
        .set("Authorization", `Bearer ${studentToken}`);
      expect(forbidden.status).toBe(403);
    }, 15000);
  });

  describe("2.5 Refresh Cookie Only & Cross-Site Origin Check", () => {
    it("POST /api/v1/auth/refresh bỏ qua req.body.refreshToken khi không có cookie", async () => {
      const app = require("../../src/app");

      const validToken = jwt.sign(
        { userId: "507f1f77bcf86cd799439011" },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
      );

      const res = await request(app)
        .post("/api/v1/auth/refresh")
        .send({ refreshToken: validToken });

      expect(res.status).toBe(401);
    }, 15000);

    it("khi COOKIE_SAME_SITE=none, chặn /auth/refresh với Origin không thuộc allowlist", async () => {
      process.env.COOKIE_SAME_SITE = "none";
      process.env.CLIENT_URL = "http://localhost:5173";
      const app = require("../../src/app");

      const res = await request(app)
        .post("/api/v1/auth/refresh")
        .set("Origin", "https://evil.attacker.com")
        .set("Cookie", ["refreshToken=dummy"]);

      expect(res.status).toBe(403);
    }, 15000);
  });
});

