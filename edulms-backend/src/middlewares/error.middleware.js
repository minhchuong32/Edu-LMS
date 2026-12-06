/**
 * Middleware xử lý route không tồn tại (404 Not Found)
 */
const notFound = (_req, res, next) => {
  const error = new Error("API endpoint không tồn tại!");
  error.statusCode = 404;
  res.status(404);
  next(error);
};

/**
 * Middleware xử lý lỗi tập trung toàn ứng dụng (Global Error Handler)
 */
const errorHandler = (err, _req, res, _next) => {
  let statusCode =
    err.statusCode || (res.statusCode && res.statusCode !== 200 ? res.statusCode : 500);
  let message = err.message || "Lỗi máy chủ nội bộ";

  // Lỗi payload JSON/urlencoded vượt quá giới hạn
  if (err.type === "entity.too.large") {
    statusCode = 413;
    message = "Dữ liệu gửi lên vượt quá giới hạn cho phép!";
  }

  // Lỗi Mongoose CastError (Sai ObjectID)
  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 400;
    message = "Dữ liệu định dạng ID không hợp lệ!";
  }

  // Lỗi Mongoose trùng lặp trường unique (E11000)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `Giá trị của trường '${field}' đã tồn tại trong hệ thống!`;
  }

  // Lỗi Mongoose ValidationError
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // Lỗi Multer (Upload file quá giới hạn hoặc định dạng không đúng)
  if (err.name === "MulterError") {
    statusCode = 400;
    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Kích thước tập tin vượt quá giới hạn tối đa cho phép (5MB)!";
    }
  }

  if (statusCode >= 500) {
    console.error("[SERVER ERROR]", err);
    message = "Lỗi máy chủ nội bộ";
  }

  const isDevelopment = process.env.NODE_ENV === "development";

  res.status(statusCode).json({
    success: false,
    message,
    stack: isDevelopment ? err.stack : null,
  });
};

module.exports = {
  notFound,
  errorHandler,
};
