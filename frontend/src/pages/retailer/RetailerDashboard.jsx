import {
    useState,
    useEffect
} from "react";

import {
    Store,
    Truck,
    PackageCheck
} from "lucide-react";

import {
    getBatches,
    addEvent
} from "../../services/batchService";

import { getErrorMessage }
    from "../../utils/helpers";

import BatchCard from "../../components/BatchCard";

import BatchQRCode from "../../components/BatchQRCode";

import Loading from "../../components/Loading";

export default function RetailerDashboard() {

    const [batches, setBatches] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [selected, setSelected] = useState(null);

    const [location, setLocation] = useState("");

    const [notes, setNotes] = useState("");

    const [qrBatch, setQrBatch] = useState(null);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const load = async () => {

        setLoading(true);

        try {

            const data = await getBatches();

            setBatches(data.batches || []);

        } catch (error) {

            setError(getErrorMessage(error));

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleSubmit = async (event) => {

        event.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        try {

            const eventType =
                selected.status === "IN_TRANSIT"
                    ? "RECEIVED"
                    : "AVAILABLE_FOR_SALE";

            await addEvent(selected._id, {
                eventType,
                location,
                notes
            });

            setSuccess("Product status updated.");

            setSelected(null);
            setLocation("");
            setNotes("");

            await load();

        } catch (error) {

            setError(getErrorMessage(error));

        } finally {

            setSaving(false);
        }
    };

    const transit = batches.filter(
        batch => batch.status === "IN_TRANSIT"
    );

    const received = batches.filter(
        batch => batch.status === "RECEIVED"
    );

    const forSale = batches.filter(
        batch => batch.status === "AVAILABLE_FOR_SALE"
    );

    const openForm = (batch) => {

        setSelected(batch);
        setLocation("");
        setNotes("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (

        <>

            <section className="welcome-banner">

                <span>RETAILER WORKSPACE</span>

                <h1>Retail Management</h1>

                <p>
                    Receive products and provide verified
                    product information to consumers.
                </p>

            </section>

            <div className="stats-grid">

                <article className="stat-card">
                    <Truck size={24} />
                    <p>Incoming Products</p>
                    <h2>{transit.length}</h2>
                </article>

                <article className="stat-card">
                    <PackageCheck size={24} />
                    <p>Received Products</p>
                    <h2>{received.length}</h2>
                </article>

                <article className="stat-card">
                    <Store size={24} />
                    <p>Available for Sale</p>
                    <h2>{forSale.length}</h2>
                </article>

            </div>

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            {selected && (

                <section className="panel form-panel">

                    <h2>
                        {selected.status === "IN_TRANSIT"
                            ? "Receive Product"
                            : "Mark Available for Sale"}
                    </h2>

                    <p>{selected.productName}</p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label htmlFor="location">
                                Retail Location
                            </label>

                            <input
                                id="location"
                                value={location}
                                onChange={event =>
                                    setLocation(event.target.value)
                                }
                                maxLength={200}
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label htmlFor="notes">
                                Notes
                            </label>

                            <textarea
                                id="notes"
                                value={notes}
                                onChange={event =>
                                    setNotes(event.target.value)
                                }
                                maxLength={500}
                            />

                        </div>

                        <div className="button-group">

                            <button
                                className="btn btn-primary"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : "Confirm"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline"
                                disabled={saving}
                                onClick={() => setSelected(null)}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </section>

            )}

            {qrBatch && (

                <section>

                    <BatchQRCode
                        key={qrBatch.batchCode}
                        batchCode={qrBatch.batchCode}
                    />

                    <button
                        className="btn btn-outline"
                        onClick={() => setQrBatch(null)}
                    >
                        Close QR Code
                    </button>

                </section>

            )}

            <div className="page-heading">

                <h2>Incoming Products</h2>

                <button
                    className="btn btn-outline"
                    onClick={load}
                    disabled={saving}
                >
                    Refresh
                </button>

            </div>

            {loading ? <Loading /> : (

                <>

                    <div className="batch-grid">

                        {transit.map(batch => (

                            <BatchCard
                                key={batch._id}
                                batch={batch}
                            >

                                <button
                                    className="btn btn-primary full-width"
                                    disabled={saving}
                                    onClick={() => openForm(batch)}
                                >
                                    Receive Product
                                </button>

                            </BatchCard>

                        ))}

                        {!transit.length && (
                            <p className="muted">
                                No incoming products.
                            </p>
                        )}

                    </div>

                    <h2 className="section-title">
                        Received Products
                    </h2>

                    <div className="batch-grid">

                        {received.map(batch => (

                            <BatchCard
                                key={batch._id}
                                batch={batch}
                            >

                                <button
                                    className="btn btn-primary full-width"
                                    disabled={saving}
                                    onClick={() => openForm(batch)}
                                >
                                    Mark Available for Sale
                                </button>

                            </BatchCard>

                        ))}

                    </div>

                    <h2 className="section-title">
                        Products for Sale
                    </h2>

                    <div className="batch-grid">

                        {forSale.map(batch => (

                            <BatchCard
                                key={batch._id}
                                batch={batch}
                            >

                                <button
                                    className="btn btn-outline full-width"
                                    onClick={() => {

                                        setQrBatch(batch);

                                        window.scrollTo({
                                            top: 0,
                                            behavior: "smooth"
                                        });
                                    }}
                                >
                                    Generate QR Code
                                </button>

                            </BatchCard>

                        ))}

                    </div>

                </>
            )}

        </>
    );
}
