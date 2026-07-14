const { validationResult } = require('express-validator');
const ApiError = require('../utils/apiError');

const validate = (req, res, next) => {
    const result = validationResult(req);

    if (result.isEmpty()) {
        return next();
    }

    const errors = result.array().reduce((acc, error) => {
        acc[error.path] = error.msg;
        return acc;
    }, {});

    return next(new ApiError(422, 'Validation failed', errors));
};

module.exports = validate;
