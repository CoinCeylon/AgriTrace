import {
    Sprout,
    Truck,
    Warehouse,
    Store
} from "lucide-react";

import { formatDate, formatStatus }
    from "../utils/helpers";

const icons = {
    HARVESTED: Sprout,
    IN_TRANSIT: Truck,
    RECEIVED: Warehouse,
    AVAILABLE_FOR_SALE: Store
};

export default function Timeline({ events = [] }) {

    if (!events.length) {

        return (
            <p className="muted">
                No supply chain events recorded.
            </p>
        );
    }

    return (

        <div className="timeline">

            {events.map((event, index) => {

                const Icon =
                    icons[event.eventType] || Sprout;

                return (

                    <div
                        className="timeline-item"
                        key={event._id || index}
                    >

                        <div className="timeline-icon">
                            <Icon size={20} />
                        </div>

                        <div className="timeline-content">

                            <h4>
                                {formatStatus(event.eventType)}
                            </h4>

                            <p>{event.location}</p>

                            <p className="muted">
                                {
                                    event.actor?.role ||
                                    event.actorRole
                                }
                                {" • "}
                                {formatDate(event.createdAt)}
                            </p>

                            {event.notes && (
                                <p>{event.notes}</p>
                            )}

                        </div>

                    </div>
                );
            })}

        </div>
    );
}
