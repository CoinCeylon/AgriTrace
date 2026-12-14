import mongoose from "mongoose";
import crypto from "node:crypto";

import Batch from "../models/Batch.js";
import SupplyChainEvent from "../models/SupplyChainEvent.js";

import {
    generateBatchHash
} from "../utils/generateHash.js";

const createError = (status, message) => {
    const error = new Error(message);
    error.statusCode = status;
    return error;
};

// CREATE NEW BATCH
export const createBatch = async (req, res, next) => {

    try {
        const {
            productName,
            farmLocation,
            harvestDate,
            quantity,
            unit = "kg"
        } = req.body;

        const date = new Date(harvestDate);
        const amount = Number(quantity);

        if (
            typeof productName !== "string" ||
            !productName.trim() ||
            typeof farmLocation !== "string" ||
            !farmLocation.trim() ||
            !harvestDate ||
            Number.isNaN(date.getTime()) ||
            date.getTime() > Date.now() ||
            !Number.isFinite(amount) ||
            amount < 0.01 ||
            !["kg", "g", "ton", "units"].includes(unit)
        ) {
            throw createError(
                400,
                "Invalid batch details"
            );
        }

        const batchCode =
            "AGR-" + crypto.randomUUID().toUpperCase();

        const batch = new Batch({
            batchCode,
            productName,
            farmLocation,
            harvestDate: date,
            quantity: amount,
            unit,
            farmer: req.user._id,
            status: "HARVESTED"
        });

        batch.dataHash = generateBatchHash(batch);

        // Save batch and initial event together
        await mongoose.connection.transaction(
            async (session) => {

                await batch.save({ session });

                await SupplyChainEvent.create(
                    [
                        {
                            batch: batch._id,
                            actor: req.user._id,
                            eventType: "HARVESTED",
                            location: farmLocation,
                            notes: "Batch registered"
                        }
                    ],
                    { session }
                );
            }
        );

        return res.status(201).json({
            success: true,
            message: "Batch created successfully",
            batch
        });

    } catch (error) {
        next(error);
    }
};

// GET BATCHES
export const getBatches = async (req, res, next) => {

    try {
        const filter = {};

        if (req.user.role === "FARMER") {
            filter.farmer = req.user._id;
        }

        const batches = await Batch
            .find(filter)
            .populate("farmer", "name")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: batches.length,
            batches
        });

    } catch (error) {
        next(error);
    }
};

// GET SINGLE BATCH
export const getBatchById = async (req, res, next) => {

    try {
        const batch = await Batch.findById(
            req.params.id
        ).populate("farmer", "name");

        if (!batch) {
            throw createError(404, "Batch not found");
        }

        if (
            req.user.role === "FARMER" &&
            String(batch.farmer._id) !==
                String(req.user._id)
        ) {
            throw createError(403, "Access denied");
        }

        return res.status(200).json({
            success: true,
            batch
        });

    } catch (error) {
        next(error);
    }
};

// ADD SUPPLY CHAIN EVENT
export const addEvent = async (req, res, next) => {

    try {
        const {
            eventType,
            location,
            notes = ""
        } = req.body;

        const transitions = {
            HARVESTED: {
                next: "IN_TRANSIT",
                role: "DISTRIBUTOR"
            },
            IN_TRANSIT: {
                next: "RECEIVED",
                role: "RETAILER"
            },
            RECEIVED: {
                next: "AVAILABLE_FOR_SALE",
                role: "RETAILER"
            }
        };

        if (
            typeof location !== "string" ||
            !location.trim() ||
            typeof notes !== "string"
        ) {
            throw createError(
                400,
                "Invalid event details"
            );
        }

        let savedEvent;
        let updatedBatch;

        await mongoose.connection.transaction(
            async (session) => {

                const batch = await Batch.findById(
                    req.params.id
                ).session(session);

                if (!batch) {
                    throw createError(
                        404,
                        "Batch not found"
                    );
                }

                const transition =
                    transitions[batch.status];

                if (
                    !transition ||
                    transition.next !== eventType
                ) {
                    throw createError(
                        400,
                        "Invalid status transition"
                    );
                }

                if (
                    req.user.role !== transition.role
                ) {
                    throw createError(
                        403,
                        "Role cannot perform this action"
                    );
                }

                // Only the retailer who received
                // the batch can mark it for sale.
                if (
                    eventType === "AVAILABLE_FOR_SALE"
                ) {
                    const receivedEvent =
                        await SupplyChainEvent.findOne({
                            batch: batch._id,
                            eventType: "RECEIVED"
                        }).session(session);

                    if (
                        !receivedEvent ||
                        String(receivedEvent.actor) !==
                            String(req.user._id)
                    ) {
                        throw createError(
                            403,
                            "Only receiving retailer can perform this action"
                        );
                    }
                }

                const events =
                    await SupplyChainEvent.create(
                        [
                            {
                                batch: batch._id,
                                actor: req.user._id,
                                eventType,
                                location,
                                notes
                            }
                        ],
                        { session }
                    );

                batch.status = eventType;

                await batch.save({ session });

                savedEvent = events[0];
                updatedBatch = batch;
            }
        );

        return res.status(201).json({
            success: true,
            message: "Supply chain event added",
            event: savedEvent,
            batch: updatedBatch
        });

    } catch (error) {
        next(error);
    }
};

// GET SUPPLY CHAIN HISTORY
export const getEvents = async (req, res, next) => {

    try {
        const batch = await Batch.findById(
            req.params.id
        );

        if (!batch) {
            throw createError(404, "Batch not found");
        }

        if (
            req.user.role === "FARMER" &&
            String(batch.farmer) !==
                String(req.user._id)
        ) {
            throw createError(403, "Access denied");
        }

        const events =
            await SupplyChainEvent
                .find({ batch: batch._id })
                .populate("actor", "name role")
                .sort({ createdAt: 1, _id: 1 });

        return res.status(200).json({
            success: true,
            events
        });

    } catch (error) {
        next(error);
    }
};
