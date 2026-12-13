import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
    {
        batch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Batch",
            required: true
        },

        actor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        eventType: {
            type: String,
            enum: [
                "HARVESTED",
                "IN_TRANSIT",
                "RECEIVED",
                "AVAILABLE_FOR_SALE"
            ],
            required: true
        },

        location: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },

        notes: {
            type: String,
            trim: true,
            maxlength: 500,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

eventSchema.index({ batch: 1, createdAt: 1 });

const SupplyChainEvent = mongoose.model(
    "SupplyChainEvent",
    eventSchema
);

export default SupplyChainEvent;
