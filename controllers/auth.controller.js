import Customer from "../models/customer.model.js";
import AppError from "../utility/app.error.js";
import jwt from 'jsonwebtoken';
import bcrypt from "bcryptjs";

export const register = async (req, res) => {

    const { firstName, lastName, email, password, dob, phone, kycID, kycType } = req.body
    const hashPassword = await bcrypt.hash(password, 10);
    const customer = await Customer.create({
        firstName,
        lastName,
        email,
        password: hashPassword,
        dob,
        phone,
        kycID,
        kycType
    });
    return res.status(200).json(customer);

}


export const login = async (req, res) => {

    const { email, password } = req.body;
    const customer = await Customer.findOne({ email }).select("+password")
    if (!customer) {
        throw new AppError("Customer not found", 400)
    }
    const match = await bcrypt.compare(password, customer.password);
    if (!match) {
        throw new AppError("Password not match", 401)
    };
    const token = await jwt.sign({ id: customer._id }, process.env.JWT_SECRET, { expiresIn: '1hr' });

    return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        customer
    })

}
