import express from 'express';
import protect from '../middleware/auth.middleware.js';
import role from '../middleware/role.middleware.js';
import {
    onboardFintechController, insertBVNOrNINController,
    validateBVNOrNINController, NIBSS_TOKENContorller, createAccountController,
    AccountBalanceController, accountNameEnquiryController, accountsController, transferController, transactionController
} from '../controllers/nibss.controller.js';
const nibssRoutes = express.Router();

nibssRoutes.post("/onboard", protect, role("owner"), onboardFintechController);
nibssRoutes.post("/insert-kyc", protect, role("admin", "owner"), insertBVNOrNINController);
nibssRoutes.post("/validate-kyc", protect, role("admin", "owner"), validateBVNOrNINController);
nibssRoutes.get("/token", protect, role("admin"), NIBSS_TOKENContorller);
nibssRoutes.post("/create-account", protect, role("owner", "admin", "user"), createAccountController);
nibssRoutes.get("/account-balance", protect, role("owner", "admin", "user"), AccountBalanceController);
nibssRoutes.get("/account-enquiry", protect, role("owner", "admin", "user"), accountNameEnquiryController);
nibssRoutes.get("/accounts", protect, role("owner", "admin"), accountsController);
nibssRoutes.post("/transfer", protect, role("user", "admin"), transferController);
nibssRoutes.get("/transaction/:ref", protect, role("user", "admin"), transactionController);




export default nibssRoutes;
