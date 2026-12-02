const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    fullName: 
    { type: String, 
        required: true, 
        trim: true, 
        maxlength: 120 
    },
    email: 
    { type: String, 
        required: true, 
        unique: true, 
        lowercase: true, 
        trim: true, 
        maxlength: 254 },
    department: 
    { type: String, 
        required: true, 
        enum: ['BSIT', 'BSOA', 'BSHM'] }
}, 
{ timestamps: true });

module.exports = mongoose.model('Teacher', teacherSchema);
