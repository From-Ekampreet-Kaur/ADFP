const User = require('../models/User');
const Admission = require('../models/Admission');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const safeUser = require('../utils/safeUser');
const sendResponse = require('../utils/sendResponse');
const signToken = require('../utils/token');

const register = asyncHandler(async (req, res) => {
    const { name, email, password, phone = '', address = '' } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.exists({ email: normalizedEmail });
    if (existingUser) {
        throw new ApiError(409, 'Email is already registered');
    }

    const user = await User.create({
        name,
        email: normalizedEmail,
        password,
        role: 'student',
        phone,
        address,
    });

    if (user.role === 'student') {
        await Admission.create({
            student: user._id,
            timeline: [
                { label: 'Account created', description: 'Student account registered.', status: 'done' },
                { label: 'Application draft', description: 'Admission form is ready to complete.', status: 'active' },
            ],
        });
    }

    sendResponse(res, 201, 'Registration successful', {
        token: signToken(user),
        user: safeUser(user),
    });
});

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
        throw new ApiError(401, 'Invalid email or password');
    }

    if (!user.isActive) {
        throw new ApiError(403, 'Account is disabled');
    }

    sendResponse(res, 200, 'Login successful', {
        token: signToken(user),
        user: safeUser(user),
    });
});

const me = asyncHandler(async (req, res) => {
    sendResponse(res, 200, 'Current user loaded', { user: safeUser(req.user) });
});

const updateMe = asyncHandler(async (req, res) => {
    const allowed = ['name', 'phone', 'address', 'avatarUrl'];
    const updates = {};

    allowed.forEach((field) => {
        if (req.body[field] !== undefined) {
            updates[field] = req.body[field];
        }
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
        new: true,
        runValidators: true,
    });

    sendResponse(res, 200, 'Profile updated', { user: safeUser(user) });
});

const getPreferences = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    sendResponse(res, 200, 'Preferences loaded', { preferences: user.preferences || {} });
});

const updatePreferences = asyncHandler(async (req, res) => {
    const { preferences } = req.body;

    if (!preferences || typeof preferences !== 'object' || Array.isArray(preferences)) {
        throw new ApiError(400, 'Preferences must be an object');
    }

    const mergedPreferences = {
        ...(req.user.preferences || {}),
        ...preferences,
    };

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { preferences: mergedPreferences },
        { new: true, runValidators: true }
    );

    sendResponse(res, 200, 'Preferences updated', { preferences: user.preferences || {} });
});

const logout = asyncHandler(async (req, res) => {
    sendResponse(res, 200, 'Logout successful');
});

module.exports = { register, login, me, updateMe, getPreferences, updatePreferences, logout };
