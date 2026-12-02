const Teacher = require('../models/teacher');

exports.createTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.create(req.body);
        res.status(201).json({ message: 'Teacher created successfully', data: teacher });
    } catch (error) {
        next(error);
    }
};

exports.getTeachers = async (req, res, next) => {
    try {
        const teachers = await Teacher.find().sort({ createdAt: -1 });
        res.status(200).json({ count: teachers.length, data: teachers });
    } catch (error) {
        next(error);
    }
};

exports.getTeacherById = async (req, res, next) => {
    try {
        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
        res.status(200).json({ data: teacher });
    } catch (error) {
        next(error);
    }
};

exports.updateTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
        res.status(200).json({ message: 'Teacher updated successfully', data: teacher });
    } catch (error) {
        next(error);
    }
};

exports.deleteTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);
        if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
        res.status(200).json({ message: 'Teacher deleted successfully' });
    } catch (error) {
        next(error);
    }
};
