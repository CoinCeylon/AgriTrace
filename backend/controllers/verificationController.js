import Batch from "../models/Batch.js";
import SupplyChainEvent from "../models/SupplyChainEvent.js";

import {
    generateBatchHash
} from "../utils/generateHash.js";

export const verifyBatch = async (req, res, next) => {

    try {
        const batchCode =
            req.params.batchCode.trim().toUpperCase();

        const batch = await Batch.findOne({
            batchCode
        }).populate("farmer", "name");

        if (!batch) {
            return res.status(404).json({
                success: false,
                message: "Product batch not found"
            });
        }

        const events = await SupplyChainEvent
            .find({ batch: batch._id })
            .populate("actor", "name role")
            .sort({ createdAt: 1, _id: 1 });

        const currentHash =
            generateBatchHash(batch);

        const localHashMatched =
            Boolean(batch.dataHash) &&
            currentHash === batch.dataHash;

        return res.status(200).json({
            success: true,

            batch: {
                batchCode: batch.batchCode,
                productName: batch.productName,
                farmLocation: batch.farmLocation,
                harvestDate: batch.harvestDate,
                quantity: batch.quantity,
                unit: batch.unit,
                farmer: batch.farmer?.name,
                status: batch.status,
                blockchainTxHash:
                    batch.blockchainTxHash,
                blockchainStatus:
                    batch.blockchainStatus
            },

            verification: {
                localHashMatched,
                blockchainVerified: false,
                message: localHashMatched
                    ? "Local hash matches. Blockchain verification pending."
                    : "Local data integrity check failed."
            },

            events: events.map(event => ({
                eventType: event.eventType,
                location: event.location,
                notes: event.notes,
                actorRole: event.actor?.role,
                createdAt: event.createdAt
            }))
        });

    } catch (error) {
        next(error);
    }
};
