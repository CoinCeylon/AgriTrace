import {
    useEffect,
    useState
} from "react";

import { getBatches }
    from "../../services/batchService";

import { getErrorMessage }
    from "../../utils/helpers";

import BatchCard from "../../components/BatchCard";

import Loading from "../../components/Loading";

export default function AdminDashboard() {

    const [batches, setBatches] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        getBatches()

            .then(data => {
                setBatches(data.batches || []);
            })

            .catch(error => {
                setError(getErrorMessage(error));
            })

            .finally(() => {
                setLoading(false);
            });

    }, []);

    return (

        <>

            <section className="welcome-banner">

                <span>ADMIN WORKSPACE</span>

                <h1>System Overview</h1>

                <p>Monitor registered agricultural batches.</p>

            </section>

            <div className="stats-grid">

                <article className="stat-card">

                    <p>Total Batches</p>

                    <h2>{batches.length}</h2>

                </article>

                <article className="stat-card">

                    <p>Submitted to Blockchain</p>

                    <h2>
                        {batches.filter(
                            batch => batch.blockchainTxHash
                        ).length}
                    </h2>

                </article>

            </div>

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            {loading ? <Loading /> : (

                <div className="batch-grid">

                    {batches.map(batch => (

                        <BatchCard
                            key={batch._id}
                            batch={batch}
                        />

                    ))}

                </div>

            )}

        </>
    );
}
