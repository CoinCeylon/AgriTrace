import crypto from "node:crypto";

export const getBatchHashPayload = (batch) => {

    return {
        batchCode: batch.batchCode,
        productName: batch.productName,
        farmLocation: batch.farmLocation,

        harvestDate: new Date(
            batch.harvestDate
        ).toISOString(),

        quantity: Number(batch.quantity),
        unit: batch.unit,

        farmer: String(
            batch.farmer?._id || batch.farmer
        )
    };
};

export const generateBatchHash = (batch) => {

    const payload = getBatchHashPayload(batch);

    const serialized = JSON.stringify(payload);

    return crypto
        .createHash("sha256")
        .update(serialized, "utf8")
        .digest("hex");
};
