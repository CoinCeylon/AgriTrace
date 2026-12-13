import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/db.js";

import User from "./models/User.js";
import Batch from "./models/Batch.js";
import SupplyChainEvent from "./models/SupplyChainEvent.js";

import authRoutes from "./routes/authRoutes.js";
import batchRoutes from "./routes/batchRoutes.js";
import verificationRoutes from "./routes/verificationRoutes.js";

import {
    notFound,
    errorHandler
} from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL ||
        "http://localhost:5173"
}));

app.use(express.json({
    limit: "100kb"
}));

// ROOT
app.get("/", (req, res) => {

    res.send("AgriTrace Backend is Running");
});

// HEALTH CHECK
app.get("/api/health", (req, res) => {

    const connected =
        mongoose.connection.readyState === 1;

    res.status(connected ? 200 : 503).json({
        success: connected,
        message: "AgriTrace API is running",
        project: "AgriTrace",
        team: "HashCrew",

        database: connected
            ? "connected"
            : "disconnected"
    });
});

// API ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/batches", batchRoutes);

app.use("/api/verify", verificationRoutes);

// ERROR HANDLING
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {

    try {
        if (
            !process.env.JWT_SECRET ||
            process.env.JWT_SECRET.length < 32
        ) {
            throw new Error(
                "A strong JWT_SECRET is required"
            );
        }

        await connectDB();

        // Initialize collections and indexes
        await Promise.all([
            User.init(),
            Batch.init(),
            SupplyChainEvent.init()
        ]);

        app.listen(PORT, () => {

            console.log(
                `Server running on http://localhost:${PORT}`
            );

            console.log(
                "AgriTrace Phase 02 API Ready"
            );
        });

    } catch (error) {

        console.error(
            "Startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
