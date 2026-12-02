require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./config/database');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: 'connected' });
});
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);

app.use('/api', (req, res) => res.status(404).json({ message: 'API endpoint not found.' }));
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
