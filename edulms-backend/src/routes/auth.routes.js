const express = require("express");
const {
  verifyActivation,
  activate,
  login,
  refresh,
  logout,
  getMe,
} = require("../controllers/auth.controller");
const { protect } = require("../middlewares");
const {
  loginLimiter,
  activationLimiter,
  refreshLimiter,
} = require("../middlewares/rateLimit.middleware");
const { verifyOriginForCookieAuth } = require("../middlewares/csrfOrigin.middleware");

const router = express.Router();

// Xác thực thông tin trước kích hoạt (Bước 1)
router.post("/verify-activation", activationLimiter, verifyActivation);

// Kích hoạt tài khoản (Bước 2 hoàn tất)
router.post("/activate", activationLimiter, activate);

// Đăng nhập
router.post("/login", loginLimiter, login);

// Làm mới Access Token và xoay vòng Refresh Token (hỗ trợ cả /refresh và /refresh-token)
router.post("/refresh", refreshLimiter, verifyOriginForCookieAuth, refresh);
router.post("/refresh-token", refreshLimiter, verifyOriginForCookieAuth, refresh);

// Đăng xuất
router.post("/logout", verifyOriginForCookieAuth, logout);

// Thông tin tài khoản hiện tại
router.get("/me", protect, getMe);

module.exports = router;
