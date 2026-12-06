const os = require("os");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const User = require("../src/models/User");
const { comparePassword } = require("../src/utils/password");
const { createInitialAdmin, validateAdminInput } = require("../src/scripts/create-admin");

describe("Part 2 - Production create-admin Script", () => {
  let mongoServer;
  let mongoUri;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
  }, 90000);

  afterEach(async () => {
    await mongoose.connect(mongoUri, { runtimeAdapters: { os } });
    await User.deleteMany({});
    await mongoose.disconnect();
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await mongoose.disconnect().catch(() => {});
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it("tạo admin đầu tiên thành công, hash bcrypt, chuẩn hóa email/userCode và không lộ mật khẩu trong log", async () => {
    const rawPassword = "AdminProd#Password2026";
    const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    const errSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    const created = await createInitialAdmin(
      {
        MONGO_URI: mongoUri,
        ADMIN_EMAIL: "  Admin.Prod@EduLMS.edu.vn ",
        ADMIN_FULL_NAME: " Quản Trị Production ",
        ADMIN_USER_CODE: " ad001 ",
        ADMIN_PASSWORD: rawPassword,
      },
      { runtimeAdapters: { os } }
    );

    expect(created.email).toBe("admin.prod@edulms.edu.vn");
    expect(created.userCode).toBe("AD001");
    expect(created.role).toBe("admin");
    expect(created.isActivated).toBe(true);
    expect(created.mustChangePassword).toBe(true);
    expect(created.password).not.toBe(rawPassword);
    expect(created.password).toMatch(/^\$2[aby]\$/);
    expect(await comparePassword(rawPassword, created.password)).toBe(true);

    const allLogs = [...logSpy.mock.calls.flat(), ...errSpy.mock.calls.flat()].join("\n");
    expect(allLogs).toContain("Đã tạo admin admin.prod@edulms.edu.vn");
    expect(allLogs).not.toContain(rawPassword);
    expect(allLogs).not.toContain(mongoUri);
  });

  it("từ chối khi chạy lần hai (đã tồn tại admin trong DB)", async () => {
    const env = {
      MONGO_URI: mongoUri,
      ADMIN_EMAIL: "first.admin@edulms.edu.vn",
      ADMIN_FULL_NAME: "First Admin",
      ADMIN_USER_CODE: "AD001",
      ADMIN_PASSWORD: "AdminProd#Password2026",
    };

    await createInitialAdmin(env, { runtimeAdapters: { os } });

    await expect(
      createInitialAdmin(
        {
          ...env,
          ADMIN_EMAIL: "second.admin@edulms.edu.vn",
          ADMIN_USER_CODE: "AD002",
        },
        { runtimeAdapters: { os } }
      )
    ).rejects.toThrow(/Đã tồn tại tài khoản admin/i);
  });

  it("từ chối khi thiếu biến môi trường bắt buộc và chỉ in tên biến thiếu", () => {
    expect(() =>
      validateAdminInput({
        MONGO_URI: mongoUri,
        ADMIN_EMAIL: "admin@edulms.edu.vn",
      })
    ).toThrow(/ADMIN_FULL_NAME, ADMIN_USER_CODE, ADMIN_PASSWORD/);
  });

  it("từ chối mật khẩu yếu, quá ngắn (<12 byte), quá dài (>72 byte) hoặc thiếu chữ hoa/thường/số", () => {
    const base = {
      MONGO_URI: mongoUri,
      ADMIN_EMAIL: "admin@edulms.edu.vn",
      ADMIN_FULL_NAME: "Admin",
      ADMIN_USER_CODE: "AD001",
    };

    expect(() => validateAdminInput({ ...base, ADMIN_PASSWORD: "Short1A" })).toThrow();
    expect(() =>
      validateAdminInput({ ...base, ADMIN_PASSWORD: "alllowercase1234" })
    ).toThrow();
    expect(() =>
      validateAdminInput({ ...base, ADMIN_PASSWORD: "ALLUPPERCASE1234" })
    ).toThrow();
    expect(() =>
      validateAdminInput({ ...base, ADMIN_PASSWORD: "NoNumbersHereAtAll" })
    ).toThrow();
    expect(() =>
      validateAdminInput({ ...base, ADMIN_PASSWORD: `A1a${"x".repeat(75)}` })
    ).toThrow();
  });
});

