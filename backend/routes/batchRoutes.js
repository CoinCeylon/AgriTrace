import express from "express";

import {
    createBatch,
    getBatches,
    getBatchById,
    addEvent,
    getEvents
} from "../controllers/batchController.js";

import {
    protect,
    authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorize("FARMER"),
    createBatch
);

router.get(
    "/",
    protect,
    getBatches
);

router.get(
    "/:id",
    protect,
    getBatchById
);

router.post(
    "/:id/events",
    protect,
    authorize("DISTRIBUTOR", "RETAILER"),
    addEvent
);

router.get(
    "/:id/events",
    protect,
    getEvents
);

export default router;
