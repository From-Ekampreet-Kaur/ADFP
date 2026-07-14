const express = require('express');
const { body, param } = require('express-validator');
const protect = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validate');
const upload = require('../middleware/upload');
const {
    getMyDocuments,
    uploadDocument,
    getDocuments,
    verifyDocument,
    deleteDocument,
} = require('../controllers/documentController');

const router = express.Router();

router.get('/me', protect, authorize('student'), getMyDocuments);
router.post(
    '/me',
    protect,
    authorize('student'),
    (req, res, next) => {
        upload.single('document')(req, res, (error) => {
            if (error) {
                return res.status(400).json({ success: false, message: error.message || 'Upload failed' });
            }
            return next();
        });
    },
    [body('documentType').optional().trim().notEmpty().withMessage('Document type is required')],
    validate,
    uploadDocument
);

router.get('/', protect, authorize('admin'), getDocuments);
router.put(
    '/:id',
    protect,
    authorize('admin'),
    [
        param('id').isMongoId().withMessage('Invalid document id'),
        body('status').optional().isIn(['pending', 'verified', 'rejected']).withMessage('Invalid document status'),
    ],
    validate,
    verifyDocument
);
router.delete('/:id', protect, deleteDocument);

module.exports = router;
