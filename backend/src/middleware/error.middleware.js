export const notFound = (req, res, next) => {
  const error = new Error(
    `Route not found: ${req.originalUrl}`
  );

  error.statusCode = 404;

  next(error);
};

export const errorHandler = (
  err,
  req,
  res,
  next
) => {
  let statusCode = err.statusCode || 500;
  let message =
    err.message || "Internal server error";
  let errors = err.errors || null;

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";

    errors = {};

    Object.keys(err.errors).forEach((field) => {
      errors[field] = err.errors[field].message;
    });
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate value";

    const field = Object.keys(
      err.keyPattern || err.keyValue || {}
    )[0];

    errors = {
      [field || "field"]:
        `${field || "Value"} already exists`,
    };
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};