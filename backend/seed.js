require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const Student = require('./models/Student');
const Admission = require('./models/Admission');
const Fee = require('./models/Fee');
const Notification = require('./models/Notification');

const courses = [
    {
        name: 'B.Tech CSE',
        department: 'Engineering',
        duration: '4 years',
        semesterFee: 85000,
        totalFee: 680000,
        description: 'Software engineering, algorithms, cloud, AI, and modern computing systems.',
        specialisations: ['AI and Machine Learning', 'Cybersecurity', 'Cloud Computing']
    },
    {
        name: 'MBA',
        department: 'Commerce',
        duration: '2 years',
        semesterFee: 110000,
        totalFee: 440000,
        description: 'Leadership, finance, marketing, operations, and entrepreneurship.',
        specialisations: ['Finance', 'Marketing', 'Human Resources']
    },
    {
        name: 'BCA',
        department: 'IT',
        duration: '3 years',
        semesterFee: 55000,
        totalFee: 330000,
        description: 'Programming, databases, networking, and application development.',
        specialisations: ['Web Development', 'Mobile Development', 'Data Analytics']
    },
    {
        name: 'B.Sc Physics',
        department: 'Science',
        duration: '3 years',
        semesterFee: 38000,
        totalFee: 228000,
        description: 'Fundamentals of classical mechanics, quantum theory, and applied laboratory work.',
        specialisations: ['Applied Physics', 'Astrophysics', 'Material Science']
    },
    {
        name: 'B.Pharm',
        department: 'Medical',
        duration: '4 years',
        semesterFee: 72000,
        totalFee: 576000,
        description: 'Pharmaceutical sciences, drug formulation, and healthcare practice.',
        specialisations: ['Pharmacology', 'Pharmaceutics', 'Quality Assurance']
    },
    {
        name: 'B.A. English',
        department: 'Arts',
        duration: '3 years',
        semesterFee: 28000,
        totalFee: 168000,
        description: 'Literature, communication, language, and critical writing.',
        specialisations: ['Literary Studies', 'Linguistics', 'Creative Writing']
    }
];

const seed = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    await Promise.all([
        User.deleteMany({}),
        Student.deleteMany({}),
        Admission.deleteMany({}),
        Fee.deleteMany({}),
        Notification.deleteMany({}),
        Course.deleteMany({})
    ]);

    const insertedCourses = await Course.insertMany(courses);

    const admin = await User.create({
        name: 'CampusFlow Administrator',
        email: 'admin@campusflow.in',
        password: 'admin123',
        role: 'admin',
        applicationId: 'CF-2025-0001'
    });

    const studentUser = await User.create({
        name: 'Emily Stone',
        email: 'emily@campusflow.in',
        password: 'student123',
        role: 'student',
        applicationId: 'CF-2025-0002'
    });

    const student = await Student.create({
        user: studentUser._id,
        applicationId: studentUser.applicationId,
        phone: '9876543210',
        guardianName: 'Linda Stone',
        parentName: 'Linda Stone',
        parentPhone: '9876543211',
        parentOccupation: 'Teacher',
        previousQualification: 'Higher Secondary',
        courseInterest: insertedCourses[0]._id
    });

    const admission = await Admission.create({
        student: student._id,
        admissionId: 'ADM-2025-0001',
        course: insertedCourses[0]._id,
        specialization: 'AI and Machine Learning',
        academicSession: '2026-27',
        statement: 'Interested in a research-driven engineering program.',
        status: 'approved',
        reviewNote: 'Demo admission approved for the seeded student.',
        submittedAt: new Date(),
        reviewedAt: new Date(),
        reviewedBy: admin._id
    });

    await Fee.create({
        student: student._id,
        admission: admission._id,
        totalAmount: insertedCourses[0].totalFee,
        paidAmount: 170000,
        dueDate: new Date(Date.now() + 30 * 86400000),
        transactions: [
            {
                amount: 170000,
                method: 'upi',
                reference: 'SEED-PAY-001',
                status: 'success',
                note: 'Seed payment'
            }
        ]
    });

    await Notification.create([
        {
            recipientUser: studentUser._id,
            recipientRole: 'student',
            title: 'Admission approved',
            message: 'Your demo admission has been approved and a fee record has been created.',
            type: 'admission',
            actionUrl: '/student/admission',
            metadata: { admissionId: admission._id }
        },
        {
            recipientRole: 'admin',
            title: 'Seed data ready',
            message: 'CampusFlow demo accounts and courses have been created.',
            type: 'system',
            actionUrl: '/admin'
        }
    ]);

    await mongoose.disconnect();
};

seed().catch((error) => {
    console.error(`Seed error: ${error.message}`);
    process.exit(1);
});
