export const notFound = (req, res) => {

    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
};

export const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || 500;
    let message = err.message || "Server error";

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(item => item.message)
            .join(", ");
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID format";
    }

    if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate record";
    }

    if (
        err instanceof SyntaxError &&
        err.status === 400
    ) {
        statusCode = 400;
        message = "Invalid JSON";
    }

    if (statusCode >= 500) {
        console.error(err);
        message = "Internal server error";
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};
