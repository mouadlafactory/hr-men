import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    // Personal Information
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        trim: true
    },
    
    /* Professional Information
    position: {
        type: String,
        required: true,
        trim: true
    },
    experience: {
        type: String,
        required: true,
        enum: ['0-1', '1-3', '3-5', '5-10', '10+']
    },
    currentCompany: {
        type: String,
        trim: true
    },
    expectedSalary: {
        type: String,
        trim: true
    },
    
    // Additional Information
    skills: [{
        type: String,
        trim: true
    }],
    motivation: {
        type: String,
        trim: true
    },
    availability: {
        type: String,
        required: true,
        enum: ['immediately', '2-weeks', '1-month', '2-months', 'negotiable']
    },
    
    // Application Status
    status: {
        type: String,
        enum: ['pending', 'reviewing', 'interview', 'accepted', 'rejected'],
        default: 'pending'
    }*/
}, {
    timestamps: true
});

export default mongoose.model('User', userSchema);
