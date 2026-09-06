import mongoose from "mongoose";

const accountSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Customer",
    },
    accountNumber: {
        type: String,
        required: true,
        unique: true,
        minlength: [10, "Account Number must be 10 digits"],
        maxlength: [10, "Account Number must be 10 digits"]
    },
    accountName: {
        type: String,
        required: true,
    },
    bankCode: {
        type: String,
        required: true,

    },
    fintechId: {
        required: true,
        type: String
    },
    balance: {
        type: Number,
        required: true,
        default: 0,
    }
    
},
    {
        timestamps: true
    }
)

const Account = mongoose.model("Account", accountSchema)
export default Account;