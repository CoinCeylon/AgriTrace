import {
    useEffect,
    useState
} from "react";

import { Link } from "react-router-dom";

import {
    Plus,
    Package,
    Blocks,
    Truck,
    Search
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import { getBatches } from "../../services/batchService";

import { getErrorMessage } from "../../utils/helpers";

import BatchCard from "../../components/BatchCard";

import Loading from "../../components/Loading";

export default function FarmerDashboard() {

    const { user } = useAuth();

    const [batches, setBatches] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const loadBatches = async () => {

        setLoading(true);
        setError("");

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
        loadBatches();
    }, []);

    const filtered = batches.filter(batch =>

        `${batch.productName} ${batch.batchCode}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const submitted = batches.filter(
        batch => Boolean(batch.blockchainTxHash)
    ).length;

    const transit = batches.filter(
        batch => batch.status === "IN_TRANSIT"
    ).length;

    return (

        <>

            <section className="welcome-banner">

                <span>FARMER WORKSPACE</span>

                <h1>Welcome, {user.name}!</h1>

                <p>
                    Manage your harvests and track your
                    agricultural products.
                </p>

                <Link
                    className="btn btn-white"
                    to="/farmer/batches/new"
                >
                    <Plus size={19} />
                    Register New Batch
                </Link>

            </section>

            <section className="stats-grid">

                <article className="stat-card">

                    <Package size={24} />

                    <p>Total Batches</p>

                    <h2>{batches.length}</h2>

                </article>

                <article className="stat-card">

                    <Blocks size={24} />

                    <p>Blockchain Submitted</p>

                    <h2>{submitted}</h2>

                </article>

                <article className="stat-card">

                    <Truck size={24} />

                    <p>In Transit</p>

                    <h2>{transit}</h2>

                </article>

            </section>

            <div className="page-heading">

                <div>
                    <h2>My Agricultural Batches</h2>
                    <p className="muted">
                        View and manage your registered products.
                    </p>
                </div>

                <button
                    className="btn btn-outline"
                    onClick={loadBatches}
                >
                    Refresh
                </button>

            </div>

            <div className="search-field">

                <Search size={19} />

                <input
                    placeholder="Search product or batch code"
                    value={search}
                    onChange={event =>
                        setSearch(event.target.value)
                    }
                />

            </div>

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            {loading ? (

                <Loading message="Loading batches..." />

            ) : filtered.length === 0 ? (

                <div className="empty-state">
                    <Package size={48} />
                    <h3>No batches found</h3>
                    <p>
                        Register a new agricultural batch
                        or change your search.
                    </p>
                </div>

            ) : (

                <div className="batch-grid">

                    {filtered.map(batch => (

                        <BatchCard
                            key={batch._id}
                            batch={batch}
                            detailsUrl={
                                `/farmer/batches/${batch._id}`
                            }
                        />

                    ))}

                </div>
            )}

        </>
    );
}
