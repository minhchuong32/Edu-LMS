const MIN_SECRET_LENGTH = 32;

const parseAllowedOrigins = (clientUrl = process.env.CLIENT_URL) => {
  if (!clientUrl || typeof clientUrl !== "string") return [];
  return clientUrl
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const validateEnv = ({ exitOnError = true } = {}) => {
  const errors = [];

  const mongoUri = process.env.MONGO_URI;
  const jwtSecret = process.env.JWT_SECRET;
  const jwtRefreshSecret = process.env.JWT_REFRESH_SECRET;
  const clientUrl = process.env.CLIENT_URL;

  if (!mongoUri || !String(mongoUri).trim()) {
    errors.push("MONGO_URI is required");
  }

  if (!jwtSecret || String(jwtSecret).length < MIN_SECRET_LENGTH) {
    errors.push(`JWT_SECRET is required and must be at least ${MIN_SECRET_LENGTH} characters`);
  }

  if (!jwtRefreshSecret || String(jwtRefreshSecret).length < MIN_SECRET_LENGTH) {
    errors.push(
      `JWT_REFRESH_SECRET is required and must be at least ${MIN_SECRET_LENGTH} characters`
    );
  }

  if (jwtSecret && jwtRefreshSecret && jwtSecret === jwtRefreshSecret) {
    errors.push("JWT_REFRESH_SECRET must be different from JWT_SECRET");
  }

  const allowedOrigins = parseAllowedOrigins(clientUrl);
  if (allowedOrigins.length === 0) {
    errors.push("CLIENT_URL is required (comma-separated list of allowed origins)");
  }

  if (errors.length > 0) {
    const message = `[ENV] Invalid configuration:\n- ${errors.join("\n- ")}`;
    console.error(message);
    if (exitOnError) {
      process.exit(1);
    }
    throw new Error(message);
  }

  return {
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT) || 5000,
    mongoUri,
    jwtSecret,
    jwtRefreshSecret,
    allowedOrigins,
  };
};

module.exports = {
  MIN_SECRET_LENGTH,
  parseAllowedOrigins,
  validateEnv,
};

