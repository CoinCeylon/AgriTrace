export const dashboardPath = (role) => {

    const paths = {
        FARMER: "/farmer",
        DISTRIBUTOR: "/distributor",
        RETAILER: "/retailer",
        ADMIN: "/admin"
    };

    return paths[role] || "/";
};

export const formatDate = (value) => {

    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

export const formatStatus = (status) => {

    return String(status || "UNKNOWN")
        .replaceAll("_", " ");
};

export const getErrorMessage = (error) => {

    return error.response?.data?.message ||
        error.message ||
        "Something went wrong";
};

export const today = () => {

    const date = new Date();

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
};
