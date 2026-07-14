const ApiError = require('../utils/apiError');

const authorize = (...roles) => (req, res, next) => {
    if (!req.user) {
        return next(new ApiError(401, 'Authentication required'));
    }

    if (roles.length === 0) {
        return next();
    }

    if (req.user.role === 'admin') {
        return next();
    }

    if (!roles.includes(req.user.role)) {
        return next(new ApiError(403, 'You do not have permission to access this resource'));
    }

    return next();
};

const isAdmin = authorize('admin');
const isStudent = authorize('student');

module.exports = authorize;
module.exports.authorize = authorize;
module.exports.isAdmin = isAdmin;
module.exports.isStudent = isStudent;
