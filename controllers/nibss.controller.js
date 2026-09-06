import Customer from "../models/customer.model.js";
import Account from "../models/account.model.js";
import Transaction from "../models/transaction.model.js";
import AppError from "../utility/app.error.js";
import {
    onboardFintech, insertBVN, insertNIN, validateBVN,
    validateNIN, createAccount, NIBSS_TOKEN, accountBalance,
    accountNameEnquiry, accounts, transfer, transaction
} from "../services/nibss.server.js";

//ONBOARDING

export const onboardFintechController = async (req, res, next) => {
    try {
        const { name, email } = req.body
        const result = await onboardFintech({ name, email });
        res.status(201).json(result);
    } catch (err) {
        next(err);
    }
}

//GENERATING NIBSS TOKEN
export const NIBSS_TOKENContorller = async (req, res, next) => {
    try {
        const token = await NIBSS_TOKEN()

        return res.status(200).json({ token })
    } catch (err) {
        next(err)
    }
}

//INSERTING BVN OR NIN

export const insertBVNOrNINController = async (req, res, next) => {
    try {
        const { kycID } = req.body;
        const customer = await Customer.findOne({ kycID });

        if (!customer) {
            throw new AppError("Account doesn't exist", 404)
        }
        const { firstName, lastName, dob, phone, kycType, kycID: kyc } = customer;

        if (kycType === 'bvn') {
            const bvn = kyc
            const nibssResponse = await insertBVN({ firstName, lastName, dob, phone, bvn })
            res.status(201).json({
                message: "BVN registered successfully",
                nibss: nibssResponse
            })
        }

        if (kycType === 'nin') {
            const nin = kyc
            const nibssResponse = await insertNIN({ firstName, lastName, dob, nin })
            res.status(201).json({
                message: "NIN registered successfully",
                nibss: nibssResponse
            })
        }

    } catch (err) {
        next(err)
    }
}

//VALIDATING BVN OR NIN

export const validateBVNOrNINController = async (req, res, next) => {
    try {
        const { kycID } = req.body

        const customer = await Customer.findOne({ kycID });
        if (!customer) {
            return res.status(409).json({ message: `KYC: ${kycID} not found` });
        }
        const { kycType } = customer;
        if (kycType === 'bvn') {
            const bvn = kycID
            const isValidated = await validateBVN({ bvn });
            customer.isVerified = true
            await customer.save()
            return res.status(200).json({
                nibss: isValidated,
                customer
            })
        }

        if (kycType === 'nin') {
            const nin = kycID
            const isValidated = await validateNIN({ nin });
            customer.isVerified = true
            await customer.save()
            return res.status(200).json({
                nibss: isValidated,
                customer
            })
        }

    } catch (err) {
        next(err)
    }
}


//CRAETE account for customers


export const createAccountController = async (req, res, next) => {
    try {
        const { kycID } = req.body;

        const token = await NIBSS_TOKEN();

        const customer = await Customer.findOne({ kycID, isVerified: req.user.isVerified });
        if (!customer) {
            throw new AppError(`${kycID}  not found or not verified`, 400);
        }
        const { kycType, dob } = customer;
        const result = await createAccount({ kycType, kycID, dob }, token);
        const { account } = result;
        const { balance, fintechId, bankCode, accountNumber, accountName } = account
        const customerAccount = await Account.create({ customer: req.user._id, balance, fintechId, bankCode, accountNumber, accountName })
        return res.status(201).json({
            success: true,
            customerAccount
        })

    } catch (err) {
        next(err);
    }
}


//get account details

export const AccountBalanceController = async (req, res, next) => {
    try {

        const account = await Account.findOne({ customer: req.user._id });
        if (!account) {
            throw new AppError("Account not found", 404)
        }
        const accountNumber = account.accountNumber
        const token = await NIBSS_TOKEN();
        const result = await accountBalance(accountNumber, token);
        return res.status(200).json({
            success: true,
            result
        })
    } catch (err) {
        next(err)
    }
}

//name enquiry
export const accountNameEnquiryController = async (req, res, next) => {
    try {
        const account = await Account.findOne({ customer: req.user._id })
        if (!account) {
            throw new AppError("Account not found", 404)
        }
        const accountNumber = account.accountNumber;
        const token = await NIBSS_TOKEN();
        const result = await accountNameEnquiry(accountNumber, token);
        return res.status(200).json({
            success: true,
            result
        })

    } catch (err) {
        next(err)
    }
}

//view all your customer accounts

export const accountsController = async (req, res, next) => {
    try {

        const token = await NIBSS_TOKEN();
        const result = await accounts(token);
        return res.status(200).json({
            success: true,
            result
        })

    } catch (err) {
        next(err)
    }
}

// make transfer
export const transferController = async (req, res, next) => {
    try {
        const { to, amount } = req.body;


        //getting sender account number from account schema
        const senderAcc = await Account.findOne({ customer: req.user._id });
        if (!senderAcc) {
            throw new AppError("Your account is not found", 404)
        }
        const { accountNumber: from, balance, } = senderAcc;

        if (amount > balance) {
            throw new AppError("Insufficient fund", 400);
        }
        if (amount < 0) {
            throw new AppError("Amount too small to send", 400);
        }
        if (from === to) {
            throw new AppError("You can't credit your own account", 400);
        }
        const token = await NIBSS_TOKEN();
        if (!token) {
            throw new AppError("Could not get NIBSS token", 500);
        }
        const data = await transfer({ from, to, amount }, token);


        const { status, reference, senderAccount, receiverAccount } = data;

        const transaction = await Transaction.create({
            senderAccount, receiverAccount, amount, reference, status
        })
        return res.status(200).json({
            transaction,

        })
    } catch (err) {
        next(err)
    }
}

//transacation check
export const transactionController = async (req, res, next) => {
    try {
        const { ref } = req.params;
        const token = await NIBSS_TOKEN();
        const result = await transaction(ref, token);
        return res.status(200).json({
            success: true,
            result
        })
    } catch (err) {
        next(err)
    }
}