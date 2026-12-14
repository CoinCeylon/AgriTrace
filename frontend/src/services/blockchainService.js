import api from "./api";

export const anchorBatch = async (id) => {
    return (
        await api.post(
            `/batches/${id}/anchor`,
            null,
            { timeout: 90000 }
        )
    ).data;
};

export const getBlockchainStatus = async (id) => {
    return (
        await api.get(
            `/batches/${id}/blockchain-status`,
            { timeout: 90000 }
        )
    ).data;
};
