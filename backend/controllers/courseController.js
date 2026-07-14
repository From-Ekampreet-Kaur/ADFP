const Course = require('../models/Course');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const getCourses = asyncHandler(async (req, res) => {
    const filter = req.user?.role === 'admin' ? {} : { isPublished: true };
    const courses = await Course.find(filter).sort({ createdAt: -1 });
    sendResponse(res, 200, 'Courses loaded', courses);
});

const getCourse = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.id);
    if (!course) throw new ApiError(404, 'Course not found');
    sendResponse(res, 200, 'Course loaded', course);
});

const createCourse = asyncHandler(async (req, res) => {
    const course = await Course.create(req.body);
    sendResponse(res, 201, 'Course created', course);
});

const updateCourse = asyncHandler(async (req, res) => {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    if (!course) throw new ApiError(404, 'Course not found');
    sendResponse(res, 200, 'Course updated', course);
});

const deleteCourse = asyncHandler(async (req, res) => {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) throw new ApiError(404, 'Course not found');
    sendResponse(res, 200, 'Course deleted');
});

module.exports = { getCourses, getCourse, createCourse, updateCourse, deleteCourse };
