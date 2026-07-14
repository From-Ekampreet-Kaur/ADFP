const fs = require('fs');
const path = require('path');
const multer = require('multer');
const ApiError = require('../utils/apiError');

const uploadDir = path.join(__dirname, '..', 'public', 'uploads');

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const base = path.basename(file.originalname, ext).replace(/[^a-z0-9]/gi, '-').toLowerCase();
        cb(null, `${Date.now()}-${base}${ext}`);
    },
});

const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

const fileFilter = (req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) {
        return cb(new ApiError(400, 'Only PDF, JPG, PNG, and WEBP files are allowed'));
    }

    return cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: Number(process.env.MAX_UPLOAD_SIZE || 5 * 1024 * 1024),
    },
});

const uploadProfilePhoto = (req, res, next) => {
    const uploader = upload.fields([
        { name: 'avatar', maxCount: 1 },
        { name: 'photo', maxCount: 1 },
    ]);

    uploader(req, res, (error) => {
        if (error) {
            return next(error);
        }

        req.file = req.files?.avatar?.[0] || req.files?.photo?.[0] || null;
        return next();
    });
};

module.exports = upload;
module.exports.upload = upload;
module.exports.uploadProfilePhoto = uploadProfilePhoto;
