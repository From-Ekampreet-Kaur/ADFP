const ApiError = require('../utils/apiError');

const notFound = (req, res, next) => {
    next(new ApiError(404, `Route ${req.originalUrl} not found`));
};

const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);

    if (process.env.NODE_ENV !== 'test') {
        console.error(error);
    }

    res.status(statusCode).json({
        success: false,
        message: error.message || 'Server error',
        errors: error.errors || null,
        stack: process.env.NODE_ENV === 'production' ? undefined : error.stack,
    });
};

module.exports = { notFound, errorHandler };
