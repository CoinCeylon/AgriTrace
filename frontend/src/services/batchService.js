import api from "./api";

export const createBatch = async (data) => {
    return (await api.post("/batches", data)).data;
};

export const getBatches = async () => {
    return (await api.get("/batches")).data;
};

export const getBatch = async (id) => {
    return (await api.get(`/batches/${id}`)).data;
};

export const addEvent = async (id, data) => {
    return (
        await api.post(`/batches/${id}/events`, data)
    ).data;
};

export const getEvents = async (id) => {
    return (
        await api.get(`/batches/${id}/events`)
    ).data;
};

export const verifyBatch = async (batchCode) => {
    return (
        await api.get(
            `/verify/${encodeURIComponent(batchCode)}`,
            { timeout: 60000 }
        )
    ).data;
};
