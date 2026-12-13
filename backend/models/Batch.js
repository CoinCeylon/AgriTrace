import mongoose from "mongoose";

const batchSchema = new mongoose.Schema(
    {
        batchCode: {
            type: String,
            required: true,
            unique: true,
            immutable: true
        },

        productName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        farmLocation: {
            type: String,
            required: true,
            trim: true,
            maxlength: 200
        },

        harvestDate: {
            type: Date,
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 0.01
        },

        unit: {
            type: String,
            enum: ["kg", "g", "ton", "units"],
            default: "kg"
        },

        farmer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: [
                "HARVESTED",
                "IN_TRANSIT",
                "RECEIVED",
                "AVAILABLE_FOR_SALE"
            ],
            default: "HARVESTED"
        },

        dataHash: {
            type: String,
            default: null
        },

        blockchainTxHash: {
            type: String,
            default: null
        },

        blockchainStatus: {
            type: String,
            enum: [
                "PENDING",
                "CONFIRMED",
                "FAILED"
            ],
            default: "PENDING"
        }
    },
    {
        timestamps: true
    }
);

batchSchema.index({ farmer: 1, createdAt: -1 });

const Batch = mongoose.model(
    "Batch",
    batchSchema
);

export default Batch;
