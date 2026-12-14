import {
    Sprout,
    MapPin,
    CalendarDays,
    Package,
    ExternalLink
} from "lucide-react";

import { Link } from "react-router-dom";

import StatusBadge from "./StatusBadge";

import { formatDate } from "../utils/helpers";

export default function BatchCard({
    batch,
    detailsUrl,
    children
}) {

    return (

        <article className="batch-card">

            <div className="batch-heading">

                <div className="crop-icon">
                    <Sprout size={26} />
                </div>

                <StatusBadge status={batch.status} />

            </div>

            <h3>{batch.productName}</h3>

            <p className="batch-code">
                {batch.batchCode}
            </p>

            <div className="batch-information">

                <p>
                    <MapPin size={16} />
                    {batch.farmLocation}
                </p>

                <p>
                    <Package size={16} />
                    {batch.quantity} {batch.unit}
                </p>

                <p>
                    <CalendarDays size={16} />
                    {formatDate(batch.harvestDate)}
                </p>

            </div>

            <p className="muted">
                Blockchain: {
                    batch.blockchainStatus ||
                    "PENDING"
                }
            </p>

            {detailsUrl && (

                <Link
                    className="btn btn-outline full-width"
                    to={detailsUrl}
                >
                    View Details
                </Link>
            )}

            <Link
                className="text-link"
                to={`/verify/${batch.batchCode}`}
            >
                Public Verification
                <ExternalLink size={14} />
            </Link>

            {children}

        </article>
    );
}
