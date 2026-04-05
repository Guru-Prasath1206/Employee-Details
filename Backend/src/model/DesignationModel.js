const mongoose = require('mongoose');

const DesignationSchema = new mongoose.Schema({
    Designation: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',      
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Designation', DesignationSchema);