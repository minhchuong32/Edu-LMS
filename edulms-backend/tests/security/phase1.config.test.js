const request = require("supertest");

describe("Phase 1 - Secrets, Env Validation, CORS, DNS & Seed Safety", () => {
  const ORIGINAL_ENV = { ...process.env };

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
    jest.dontMock("dns");
    jest.dontMock("mongoose");
    jest.resetModules();
    jest.restoreAllMocks();
  });

  describe("1.3 env.js & utils/jwt.js", () => {
    it("từ chối khởi động (process.exit(1)) khi thiếu biến môi trường bắt buộc", () => {
      const exitSpy = jest.spyOn(process, "exit").mockImplementation(() => {
        throw new Error("PROCESS_EXIT_1");
      });
      const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});

      delete process.env.MONGO_URI;
      const { validateEnv } = require("../../src/config/env");

      expect(() => validateEnv()).toThrow("PROCESS_EXIT_1");
      expect(exitSpy).toHaveBeenCalledWith(1);
      expect(errSpy).toHaveBeenCalled();
    });

    it("từ chối khi JWT_SECRET ngắn hơn 32 ký tự hoặc trùng JWT_REFRESH_SECRET", () => {
      jest.spyOn(process, "exit").mockImplementation(() => {
        throw new Error("PROCESS_EXIT_1");
      });
      jest.spyOn(console, "error").mockImplementation(() => {});

      process.env.MONGO_URI = "mongodb://localhost:27017/edulms_test";
      process.env.CLIENT_URL = "http://localhost:5173";
      process.env.JWT_SECRET = "short_secret";
      process.env.JWT_REFRESH_SECRET = "short_secret";

      const { validateEnv } = require("../../src/config/env");
      expect(() => validateEnv()).toThrow("PROCESS_EXIT_1");

      process.env.JWT_SECRET = "a".repeat(32);
      process.env.JWT_REFRESH_SECRET = "a".repeat(32);
      expect(() => validateEnv()).toThrow("PROCESS_EXIT_1");
    });

    it("không dùng fallback secret mặc định trong utils/jwt.js", () => {
      delete process.env.JWT_SECRET;
      delete process.env.JWT_REFRESH_SECRET;
      const {
        generateAccessToken,
        generateRefreshToken,
        verifyToken,
      } = require("../../src/utils/jwt");

      expect(() => generateAccessToken({ userId: "1" })).toThrow();
      expect(() => generateRefreshToken({ userId: "1" })).toThrow();
      expect(() => verifyToken("abc.def.ghi", false)).toThrow();
      expect(() => verifyToken("abc.def.ghi", true)).toThrow();
    });
  });

  describe("1.4 CORS Allowlist", () => {
    it("chỉ trả Access-Control-Allow-Origin cho origin thuộc CLIENT_URL và chặn origin lạ", async () => {
      process.env.CLIENT_URL = "http://localhost:5173, https://staging.edulms.edu.vn";
      jest.resetModules();
      const app = require("../../src/app");

      const allowedRes = await request(app)
        .get("/api/v1/health")
        .set("Origin", "https://staging.edulms.edu.vn");
      expect(allowedRes.headers["access-control-allow-origin"]).toBe(
        "https://staging.edulms.edu.vn"
      );

      const evilRes = await request(app)
        .get("/api/v1/health")
        .set("Origin", "https://evil.attacker.com");
      expect(evilRes.headers["access-control-allow-origin"]).toBeUndefined();
    }, 30000);
  });

  describe("1.6 config/db.js & seed.js", () => {
    it("chỉ gọi dns.setServers khi có biến môi trường DNS_SERVERS", async () => {
      const dns = require("dns");
      const dnsSpy = jest.spyOn(dns, "setServers").mockImplementation(() => {});
      const mongoose = require("mongoose");
      jest.spyOn(mongoose, "connect").mockResolvedValue({
        connection: { host: "localhost" },
      });

      delete process.env.DNS_SERVERS;
      jest.resetModules();
      jest.doMock("dns", () => ({ setServers: dnsSpy }));
      jest.doMock("mongoose", () => ({ connect: jest.fn().mockResolvedValue({ connection: { host: "localhost" } }) }));
      let connectDB = require("../../src/config/db");
      await connectDB();
      expect(dnsSpy).not.toHaveBeenCalled();

      process.env.DNS_SERVERS = "8.8.8.8, 1.1.1.1";
      jest.resetModules();
      jest.doMock("dns", () => ({ setServers: dnsSpy }));
      jest.doMock("mongoose", () => ({ connect: jest.fn().mockResolvedValue({ connection: { host: "localhost" } }) }));
      connectDB = require("../../src/config/db");
      await connectDB();
      expect(dnsSpy).toHaveBeenCalledWith(["8.8.8.8", "1.1.1.1"]);
    });

    it("seed.js từ chối NODE_ENV=production và database không kết thúc bằng _local/_staging/_dev/_test", () => {
      const { assertSeedAllowed } = require("../../src/scripts/seed");
      const { getDatabaseName } = require("../../src/utils/mongoUri");

      expect(getDatabaseName("mongodb://localhost:27017/edulms_staging")).toBe(
        "edulms_staging"
      );

      expect(() =>
        assertSeedAllowed("mongodb://localhost:27017/edulms_staging", { NODE_ENV: "production" })
      ).toThrow();

      expect(() =>
        assertSeedAllowed("mongodb://localhost:27017/edulms_prod", { NODE_ENV: "development" })
      ).toThrow();

      expect(
        assertSeedAllowed("mongodb://localhost:27017/edulms_staging", { NODE_ENV: "development" })
      ).toBe("edulms_staging");
      expect(
        assertSeedAllowed("mongodb://localhost:27017/edulms-local", { NODE_ENV: "development" })
      ).toBe("edulms-local");
    });
  });
});
