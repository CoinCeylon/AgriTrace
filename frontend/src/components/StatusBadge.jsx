import { formatStatus } from "../utils/helpers";

export default function StatusBadge({ status }) {

    return (
        <span
            className={
                `status-badge status-${String(
                    status || "unknown"
                ).toLowerCase()}`
            }
        >
            {formatStatus(status)}
        </span>
    );
}
