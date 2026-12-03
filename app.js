require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const connectDB = require('./config/database');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const authRoutes = require('./routes/authRoutes');
const { requireAdmin } = require('./middleware/authMiddleware');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const publicDirectory = path.join(__dirname, 'public');
const cookieName = process.env.SESSION_COOKIE_NAME || 'connect.sid';
const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error('SESSION_SECRET must be configured with at least 32 characters.');
}

if (process.env.RENDER || process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

const mongooseClientPromise = new Promise((resolve) => {
    if (mongoose.connection.readyState === 1) return resolve(mongoose.connection.getClient());
    mongoose.connection.once('open', () => resolve(mongoose.connection.getClient()));
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    name: cookieName,
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        clientPromise: mongooseClientPromise,
        collectionName: 'sessions',
        ttl: 8 * 60 * 60
    }),
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER),
        sameSite: 'lax',
        maxAge: 8 * 60 * 60 * 1000,
        path: '/'
    }
}));

app.use('/api/auth', authRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', database: 'connected' }));
app.use('/api/students', requireAdmin, studentRoutes);
app.use('/api/teachers', requireAdmin, teacherRoutes);
app.use('/api', (req, res) => res.status(404).json({ message: 'API endpoint not found.' }));

app.get(['/', '/index.html'], (req, res) => {
    if (!req.session?.admin) return res.redirect(302, '/login.html');
    return res.sendFile(path.join(publicDirectory, 'index.html'));
});
app.use(express.static(publicDirectory));
app.use(errorHandler);

const startServer = async () => {
    try {
        await connectDB();
        const port = Number(process.env.PORT) || 3000;
        app.listen(port, '0.0.0.0', () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error(`Failed to start server: ${error.message}`);
        process.exitCode = 1;
    }
};

if (require.main === module) startServer();

module.exports = { app, startServer };
