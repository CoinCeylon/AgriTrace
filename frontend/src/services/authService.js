import api from "./api";

export const loginUser = async (data) => {
    return (await api.post("/auth/login", data)).data;
};

export const registerUser = async (data) => {
    return (await api.post("/auth/register", data)).data;
};

export const getProfile = async () => {
    return (await api.get("/auth/profile")).data;
};
