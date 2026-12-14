import {
    useState,
    useEffect
} from "react";

import {
    Link,
    useParams
} from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import {
    getBatch,
    getEvents
} from "../../services/batchService";

import {
    formatDate,
    getErrorMessage
} from "../../utils/helpers";

import Loading from "../../components/Loading";

import StatusBadge from "../../components/StatusBadge";

import BlockchainButton
    from "../../components/BlockchainButton";

import BatchQRCode from "../../components/BatchQRCode";

import Timeline from "../../components/Timeline";

export default function BatchDetails() {

    const { id } = useParams();

    const [batch, setBatch] = useState(null);

    const [events, setEvents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const load = async () => {

            setLoading(true);
            setError("");

            try {

                const [batchData, eventData] =
                    await Promise.all([
                        getBatch(id),
                        getEvents(id)
                    ]);

                setBatch(batchData.batch);

                setEvents(eventData.events || []);

            } catch (error) {

                setError(getErrorMessage(error));

            } finally {

                setLoading(false);
            }
        };

        load();

    }, [id]);

    if (loading) return <Loading />;

    if (error || !batch) {

        return (
            <div className="alert alert-error">
                {error || "Batch not found"}
            </div>
        );
    }

    return (

        <>

            <Link
                to="/farmer"
                className="text-link"
            >
                <ArrowLeft size={18} />
                Back to Dashboard
            </Link>

            <div className="page-heading">

                <div>

                    <h1>{batch.productName}</h1>

                    <p className="batch-code">
                        {batch.batchCode}
                    </p>

                </div>

                <StatusBadge status={batch.status} />

            </div>

            <div className="details-grid">

                <div className="stack">

                    <section className="panel">

                        <h2>Product Information</h2>

                        <div className="information-grid">

                            <div>
                                <small>Product</small>
                                <strong>{batch.productName}</strong>
                            </div>

                            <div>
                                <small>Farm Location</small>
                                <strong>{batch.farmLocation}</strong>
                            </div>

                            <div>
                                <small>Harvest Date</small>
                                <strong>
                                    {formatDate(batch.harvestDate)}
                                </strong>
                            </div>

                            <div>
                                <small>Quantity</small>
                                <strong>
                                    {batch.quantity} {batch.unit}
                                </strong>
                            </div>

                        </div>

                        <div className="hash-box">

                            <small>SHA-256 DATA HASH</small>

                            <code>{batch.dataHash}</code>

                        </div>

                    </section>

                    <BlockchainButton
                        key={batch._id}
                        batch={batch}
                    />

                    <section className="panel">

                        <h2>Supply Chain History</h2>

                        <Timeline events={events} />

                    </section>

                </div>

                <div>

                    <BatchQRCode
                        batchCode={batch.batchCode}
                    />

                </div>

            </div>

        </>
    );
}
