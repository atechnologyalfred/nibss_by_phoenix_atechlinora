import mongoose from "mongoose";
const customerSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "Customer name is required"],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, "Customer name is required"],
        trim: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        minlength: [10, "Email length is more than 10"],
        maxlength: [40, "Email length is over 40"],
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        // minlength: [8, "Password is less than 8"],
        // maxlength: [20, "Password is too long "],
        select: false,
        required: true,
    },
    phone: {
        type: String,
        required: [true, "Please provide your number"],
        unique: true
    },
    dob: {
        type: Date,
        required: true,
    },
    kycType: {
        type: String,
        enum: ["bvn", "nin"],
        required: true,
        default: 'bvn',
        index: true
    },
    kycID: {
        type: String,
        trim: true,
        required: true,
        unique: true,
    },
    role: {
        type: String,
        required: true,
        enum: ['user', 'admin', 'owner'],
        default: 'user'
    },

    isVerified: {
        type: Boolean,
        required: true,
        default: false
    },
    status: {
        type: String,
        required: true,
        enum: ['active', "closed", "blocked"],
        default: 'active'
    }

})

const Customer = mongoose.model("Customer", customerSchema);
export default Customer;