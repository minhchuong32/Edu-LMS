process.env.NODE_ENV = "test";
process.env.MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/edulms_test";
process.env.JWT_SECRET =
  process.env.JWT_SECRET || "test_access_secret_key_at_least_32_characters_long_001";
process.env.JWT_REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET ||
  "test_refresh_secret_key_at_least_32_characters_long_002";
process.env.CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

