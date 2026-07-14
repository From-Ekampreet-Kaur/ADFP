const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
connectDB();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'CampusFlow API' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/admissions', require('./routes/admissionRoutes'));
app.use('/api/fees', require('./routes/feeRoutes'));
app.use('/api/student', require('./routes/studentRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/admin/notifications', require('./routes/notificationRoutes'));
app.use('/api/admin/documents', require('./routes/documentRoutes'));
app.use('/api/student/documents', require('./routes/documentRoutes'));
app.use('/api/documents', require('./routes/documentRoutes'));
app.use('/api/v1/users', require('./routes/userRoutes'));

app.use(notFound);
app.use(errorHandler);

const defaultPort = Number(process.env.PORT) || 5000;

const startServer = (port = defaultPort, attempt = 0) => {
    const server = app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE' && attempt < 10) {
            const nextPort = port + 1;
            console.warn(`Port ${port} is busy. Trying ${nextPort}...`);
            server.close(() => startServer(nextPort, attempt + 1));
            return;
        }

        console.error('Failed to start server:', err);
        process.exit(1);
    });
};

startServer();
