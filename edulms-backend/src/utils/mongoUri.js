const MONGO_URI_DB_REGEX = /^mongodb(?:\+srv)?:\/\/[^/]+\/([^?]*)/i;

/**
 * Trích xuất tên database từ MongoDB URI (hỗ trợ mongodb:// nhiều host và mongodb+srv://).
 * Trả về null nếu URI không hợp lệ hoặc không chứa tên database.
 * @param {string} uri
 * @returns {string | null}
 */
function getDatabaseName(uri) {
  if (!uri || typeof uri !== "string") {
    return null;
  }

  const match = uri.trim().match(MONGO_URI_DB_REGEX);
  if (!match) {
    return null;
  }

  const rawDbName = match[1];
  if (!rawDbName) {
    return null;
  }

  try {
    const decoded = decodeURIComponent(rawDbName).trim();
    return decoded.length > 0 ? decoded : null;
  } catch {
    return null;
  }
}

module.exports = {
  getDatabaseName,
};

