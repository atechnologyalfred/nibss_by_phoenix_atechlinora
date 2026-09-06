import jwt from 'jsonwebtoken';
import AppError from "../utility/app.error.js";
import Customer from '../models/customer.model.js';
const protect = async (req, res, next) => {
    try {
        const auth = req.headers.authorization;
        if (!auth || !auth.toLowerCase().startsWith("bearer")) {
            throw new AppError("Token not found", 401);
        }
        const token = auth.split(" ")[1];
        const decode = await jwt.verify(token, process.env.JWT_SECRET)
        req.user = await Customer.findById(decode.id);
        next()

    } catch (err) {
        next(err)
    }
}
export default protect;