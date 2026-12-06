const { parseAllowedOrigins } = require("../config/env");

const resolveCookieSameSite = () => {
  const configured = (process.env.COOKIE_SAME_SITE || "").trim().toLowerCase();
  if (["lax", "strict", "none"].includes(configured)) {
    return configured;
  }
  return process.env.NODE_ENV === "production" ? "none" : "lax";
};

const extractRequestOrigin = (req) => {
  const originHeader = req.get("origin");
  if (originHeader) return originHeader.trim();

  const refererHeader = req.get("referer");
  if (refererHeader) {
    try {
      return new URL(refererHeader).origin;
    } catch {
      return null;
    }
  }
  return null;
};

/**
 * Bảo vệ CSRF cho các endpoint dùng cookie (refresh/logout):
 * Khi COOKIE_SAME_SITE=none (cross-site) hoặc khi có header Origin/Referer,
 * bắt buộc origin phải nằm trong allowlist CLIENT_URL.
 */
const verifyOriginForCookieAuth = (req, res, next) => {
  const sameSite = resolveCookieSameSite();
  const requestOrigin = extractRequestOrigin(req);

  if (sameSite !== "none" && !requestOrigin) {
    return next();
  }

  const allowedOrigins = parseAllowedOrigins();
  if (!requestOrigin || !allowedOrigins.includes(requestOrigin)) {
    return res.status(403).json({
      success: false,
      message: "Origin không hợp lệ cho thao tác xác thực!",
    });
  }

  return next();
};

module.exports = {
  resolveCookieSameSite,
  verifyOriginForCookieAuth,
};

