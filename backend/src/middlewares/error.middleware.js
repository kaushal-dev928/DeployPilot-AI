
import multer from "multer";

export const errorHandler = (err, req, res, next) => {
  console.error("API Error:", err.message);

  // 1. Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File size must not exceed 5 MB",
      });
    }

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // 2. File validation errors
  if (err.message === "Only PDF, DOCX and TXT files are allowed") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // 3. Expected business errors
  const businessErrors = {
    "Task must be approved before execution": 409,
    "Task dependencies are not completed": 409,
    "Task has already been executed": 409,
    "Task is already being executed or is not eligible": 409,
    "Task has no valid configured operation": 400,
    "Unsupported operation arguments": 400,
    "Unsupported HRMS operation": 400,
    "Implementation task not found": 404,
  };

  const statusCode = businessErrors[err.message];

  if (statusCode) {
    return res.status(statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // 4. Unexpected server errors
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
