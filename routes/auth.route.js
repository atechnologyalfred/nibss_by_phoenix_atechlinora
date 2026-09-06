import express from 'express';
const authRoute = express.Router();
import { register, login } from '../controllers/auth.controller.js';
import catchAsync from '../middleware/catch.async.middleware.js';
authRoute.post("/register", catchAsync(register));
authRoute.post("/login", catchAsync(login));
export default authRoute;