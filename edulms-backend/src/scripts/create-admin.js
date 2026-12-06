const path = require("path");
if (process.env.NODE_ENV !== "test") {
  require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });
}

const mongoose = require("mongoose");
const User = require("../models/User");
const { hashPassword } = require("../utils/password");

const REQUIRED_ENV_VARS = [
  "MONGO_URI",
  "ADMIN_EMAIL",
  "ADMIN_FULL_NAME",
  "ADMIN_USER_CODE",
  "ADMIN_PASSWORD",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateAdminInput(env = process.env) {
  const missing = REQUIRED_ENV_VARS.filter(
    (key) => !env?.[key] || !String(env[key]).trim()
  );
  if (missing.length > 0) {
    throw new Error(`Thiếu biến môi trường bắt buộc: ${missing.join(", ")}`);
  }

  const email = String(env.ADMIN_EMAIL).trim().toLowerCase();
  if (!EMAIL_REGEX.test(email)) {
    throw new Error("ADMIN_EMAIL không đúng định dạng email hợp lệ.");
  }

  const fullName = String(env.ADMIN_FULL_NAME).trim();
  const userCode = String(env.ADMIN_USER_CODE).trim().toUpperCase();
  const password = String(env.ADMIN_PASSWORD);

  const byteLength = Buffer.byteLength(password, "utf8");
  if (byteLength < 12 || byteLength > 72) {
    throw new Error("ADMIN_PASSWORD phải có độ dài từ 12 đến 72 byte.");
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    throw new Error(
      "ADMIN_PASSWORD phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số."
    );
  }

  return {
    mongoUri: String(env.MONGO_URI).trim(),
    email,
    fullName,
    userCode,
    password,
  };
}

async function createInitialAdmin(env = process.env, connectOptions = {}) {
  const { mongoUri, email, fullName, userCode, password } = validateAdminInput(env);

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 15000,
    ...connectOptions,
  });

  try {
    await User.syncIndexes();

    const existingAdmin = await User.exists({ role: "admin" });
    if (existingAdmin) {
      throw new Error(
        "Đã tồn tại tài khoản admin trong hệ thống. Từ chối tạo thêm hoặc ghi đè."
      );
    }

    const existingDuplicate = await User.findOne({
      $or: [{ email }, { userCode }],
    }).select("_id");
    if (existingDuplicate) {
      throw new Error("Email hoặc userCode đã tồn tại trong hệ thống.");
    }

    const hashedPassword = await hashPassword(password);

    const adminUser = await User.create({
      fullName,
      email,
      userCode,
      password: hashedPassword,
      role: "admin",
      isActivated: true,
      mustChangePassword: true,
    });

    console.log(`Đã tạo admin ${adminUser.email}`);
    return adminUser;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

if (require.main === module) {
  createInitialAdmin(process.env)
    .then(() => {
      process.exit(0);
    })
    .catch((err) => {
      console.error(`Lỗi tạo admin: ${err.message || "Không xác định"}`);
      process.exit(1);
    });
}

module.exports = {
  REQUIRED_ENV_VARS,
  validateAdminInput,
  createInitialAdmin,
};

