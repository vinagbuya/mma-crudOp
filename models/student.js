const mongoose = require('mongoose');

const departments = ['BSIT', 'BSOA', 'BSHM'];

const studentSchema = new mongoose.Schema({
    name:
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
    course: 
    { type: String, 
        required: true, 
        enum: departments },
    yearLevel: 
    { type: Number, 
        required: true, min: 1, max: 4 
    }
}, 
{ timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
