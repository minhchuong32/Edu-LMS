const jwt = require("jsonwebtoken");

const getAccessSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not configured");
  }
  return secret;
};

const getRefreshSecret = () => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET environment variable is not configured");
  }
  return secret;
};

/**
 * Tạo Access Token
 * @param {object} payload Thông tin đưa vào token (userId, role...)
 * @param {string} expiresIn Thời gian hết hạn (mặc định '15m')
 * @returns {string}
 */
const generateAccessToken = (payload, expiresIn = process.env.JWT_EXPIRES_IN || "15m") => {
  return jwt.sign(payload, getAccessSecret(), { expiresIn });
};

/**
 * Tạo Refresh Token
 * @param {object} payload
 * @param {string} expiresIn (mặc định '7d')
 * @returns {string}
 */
const generateRefreshToken = (payload, expiresIn = process.env.JWT_REFRESH_EXPIRES_IN || "7d") => {
  return jwt.sign(payload, getRefreshSecret(), { expiresIn });
};

/**
 * Xác thực Token JWT
 * @param {string} token
 * @param {boolean} isRefreshToken Có phải mã refresh token không
 * @returns {object} Decoded payload
 */
const verifyToken = (token, isRefreshToken = false) => {
  const secret = isRefreshToken ? getRefreshSecret() : getAccessSecret();
  return jwt.verify(token, secret);
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
};
