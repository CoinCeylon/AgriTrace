import express from "express";
import { rateLimit } from "express-rate-limit";

import {
    register,
    login,
    getProfile
} from "../controllers/authController.js";

import {
    protect
} from "../middleware/authMiddleware.js";

const router = express.Router();

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many requests. Try again later."
    }
});

router.post(
    "/register",
    authLimiter,
    register
);

router.post(
    "/login",
    authLimiter,
    login
);

router.get(
    "/profile",
    protect,
    getProfile
);

export default router;
