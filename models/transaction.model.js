import mongoose from "mongoose";
const transactionSchema = new mongoose.Schema({
    senderAccount: {
        type: String,
        required: true,
    },
    receiverAccount: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0,
    },
    reference: {
        type: String,
        required: true,
        unique: true,
    },
    status: {
        type: String,
        required: true,
    }
},
    {
        timestamps: true
    },

)

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;