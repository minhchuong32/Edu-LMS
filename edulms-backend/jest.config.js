module.exports = {
  testEnvironment: "<rootDir>/tests/jestNodeEnv.js",
  setupFiles: ["<rootDir>/tests/setupEnv.js"],
  collectCoverageFrom: ["src/**/*.js", "!src/server.js", "!src/config/db.js"],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
};
