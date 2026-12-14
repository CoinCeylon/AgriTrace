import {
    useState,
    useEffect
} from "react";

import { Truck, Package }
    from "lucide-react";

import {
    getBatches,
    addEvent
} from "../../services/batchService";

import { getErrorMessage }
    from "../../utils/helpers";

import BatchCard from "../../components/BatchCard";

import Loading from "../../components/Loading";

export default function DistributorDashboard() {

    const [batches, setBatches] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [selected, setSelected] = useState(null);

    const [location, setLocation] = useState("");

    const [notes, setNotes] = useState("");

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

            await addEvent(selected._id, {

                eventType: "IN_TRANSIT",

                location,

                notes

            });

            setSuccess(
                "Transportation successfully recorded."
            );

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

    const available = batches.filter(
        batch => batch.status === "HARVESTED"
    );

    const inTransit = batches.filter(
        batch => batch.status === "IN_TRANSIT"
    );

    return (

        <>

            <section className="welcome-banner">

                <span>DISTRIBUTOR WORKSPACE</span>

                <h1>Distribution Management</h1>

                <p>
                    Track transportation and agricultural
                    product movements.
                </p>

            </section>

            <div className="stats-grid">

                <article className="stat-card">

                    <Package size={25} />

                    <p>Available for Transport</p>

                    <h2>{available.length}</h2>

                </article>

                <article className="stat-card">

                    <Truck size={25} />

                    <p>In Transit</p>

                    <h2>{inTransit.length}</h2>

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
                        Start Transportation
                    </h2>

                    <p>{selected.productName}</p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label htmlFor="location">
                                Transport Location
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
                                Transport Notes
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
                                    : "Confirm Transportation"}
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

            <div className="page-heading">

                <h2>Available Agricultural Batches</h2>

                <button
                    className="btn btn-outline"
                    onClick={load}
                    disabled={saving}
                >
                    Refresh
                </button>

            </div>

            {loading ? (

                <Loading />

            ) : (

                <div className="batch-grid">

                    {available.map(batch => (

                        <BatchCard
                            key={batch._id}
                            batch={batch}
                        >

                            <button
                                className="btn btn-primary full-width"
                                disabled={saving}
                                onClick={() => {

                                    setSelected(batch);
                                    setLocation("");
                                    setNotes("");

                                    window.scrollTo({
                                        top: 0,
                                        behavior: "smooth"
                                    });
                                }}
                            >
                                <Truck size={18} />
                                Start Transportation
                            </button>

                        </BatchCard>

                    ))}

                    {!available.length && (
                        <p className="muted">
                            No harvested batches available.
                        </p>
                    )}

                </div>

            )}

            <h2 className="section-title">
                Products in Transit
            </h2>

            <div className="batch-grid">

                {inTransit.map(batch => (

                    <BatchCard
                        key={batch._id}
                        batch={batch}
                    />

                ))}

            </div>

        </>
    );
}
