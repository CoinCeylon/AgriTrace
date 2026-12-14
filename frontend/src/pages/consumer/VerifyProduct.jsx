import {
    useState,
    useEffect
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import {
    ShieldCheck,
    ShieldAlert,
    Search,
    Sprout,
    Clock,
    ExternalLink
} from "lucide-react";

import { verifyBatch }
    from "../../services/batchService";

import {
    formatDate,
    getErrorMessage
} from "../../utils/helpers";

import Navbar from "../../components/Navbar";

import Timeline from "../../components/Timeline";

import Loading from "../../components/Loading";

import StatusBadge from "../../components/StatusBadge";

export default function VerifyProduct() {

    const { batchCode } = useParams();

    const navigate = useNavigate();

    const [code, setCode] =
        useState(batchCode || "");

    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [refresh, setRefresh] = useState(0);

    useEffect(() => {

        let active = true;

        setCode(batchCode || "");
        setResult(null);
        setError("");

        if (!batchCode) {
            setLoading(false);
            return;
        }

        const load = async () => {

            setLoading(true);

            try {

                const data = await verifyBatch(batchCode);

                if (active) setResult(data);

            } catch (error) {

                if (active) {
                    setError(getErrorMessage(error));
                }

            } finally {

                if (active) setLoading(false);
            }
        };

        load();

        return () => {
            active = false;
        };

    }, [batchCode, refresh]);

    const handleSearch = (event) => {

        event.preventDefault();

        const normalized = code.trim().toUpperCase();

        if (!normalized) return;

        if (normalized === batchCode) {
            setRefresh(value => value + 1);
        } else {
            navigate(
                `/verify/${encodeURIComponent(normalized)}`
            );
        }
    };

    const verification = result?.verification;

    const verified =
        verification?.status === "VERIFIED" &&
        verification?.localHashMatched === true &&
        verification?.blockchainVerified === true;

    const mismatch =
        verification?.status === "MISMATCH" ||
        verification?.localHashMatched === false;

    const unavailable =
        verification?.status === "UNAVAILABLE";

    const batch = result?.batch;

    return (

        <>

            <Navbar />

            <main className="verification-page">

                <section className="verification-heading">

                    <div className="crop-icon">
                        <ShieldCheck size={35} />
                    </div>

                    <h1>Verify Your Product</h1>

                    <p className="muted">
                        Discover where your food comes from.
                    </p>

                    <form
                        className="verify-search"
                        onSubmit={handleSearch}
                    >

                        <input
                            aria-label="Batch code"
                            value={code}
                            onChange={event =>
                                setCode(event.target.value)
                            }
                            placeholder="Enter batch code"
                            required
                        />

                        <button
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            <Search size={19} />
                            Verify
                        </button>

                    </form>

                </section>

                {loading && (
                    <Loading
                        message="Checking product and blockchain records..."
                    />
                )}

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                {result && batch && !loading && (

                    <div className="stack">

                        <section
                            className={
                                `verification-result ${
                                    verified
                                        ? "verified"
                                        : mismatch
                                            ? "mismatch"
                                            : "pending"
                                }`
                            }
                        >

                            {verified ? (
                                <ShieldCheck size={45} />
                            ) : mismatch ? (
                                <ShieldAlert size={45} />
                            ) : (
                                <Clock size={45} />
                            )}

                            <h2>

                                {verified
                                    ? "Original Batch Data Verified"
                                    : mismatch
                                        ? "Data Integrity Check Failed"
                                        : unavailable
                                            ? "Blockchain Service Unavailable"
                                            : "Blockchain Verification Pending"}

                            </h2>

                            <p>

                                {verified
                                    ? "The original batch record matches its Cardano proof."
                                    : mismatch
                                        ? "Product data does not match the expected proof."
                                        : verification?.message}

                            </p>

                        </section>

                        <section className="panel">

                            <div className="product-heading">

                                <div className="crop-icon large">
                                    <Sprout size={36} />
                                </div>

                                <div>

                                    <h1>{batch.productName}</h1>

                                    <p className="batch-code">
                                        {batch.batchCode}
                                    </p>

                                </div>

                            </div>

                            <StatusBadge
                                status={batch.status}
                            />

                            <div className="information-grid">

                                <div>
                                    <small>Farmer</small>
                                    <strong>
                                        {batch.farmer || "-"}
                                    </strong>
                                </div>

                                <div>
                                    <small>Farm Location</small>
                                    <strong>
                                        {batch.farmLocation}
                                    </strong>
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

                        </section>

                        <section className="panel">

                            <h2>Farm-to-Table Journey</h2>

                            <Timeline
                                events={result.events || []}
                            />

                            <p className="muted">
                                Supply chain events are reported
                                by participants and are not
                                individually anchored on-chain.
                            </p>

                        </section>

                        <section className="panel">

                            <h2>Blockchain Proof</h2>

                            <p>
                                Network:{" "}
                                {verification?.network ||
                                    "Cardano Preprod"}
                            </p>

                            <p>
                                Local Hash Match:{" "}
                                {verification?.localHashMatched
                                    ? "Yes"
                                    : "No"}
                            </p>

                            <p>
                                On-chain Verification:{" "}
                                {verified ? "Passed" : "Not verified"}
                            </p>

                            {verification?.currentHash && (

                                <div className="hash-box">

                                    <small>CURRENT DATA HASH</small>

                                    <code>
                                        {verification.currentHash}
                                    </code>

                                </div>

                            )}

                            {verification?.onChainHash && (

                                <div className="hash-box">

                                    <small>ON-CHAIN HASH</small>

                                    <code>
                                        {verification.onChainHash}
                                    </code>

                                </div>

                            )}

                            {batch.blockchainTxHash && (

                                <div className="hash-box">

                                    <small>TRANSACTION HASH</small>

                                    <code>
                                        {batch.blockchainTxHash}
                                    </code>

                                    <a
                                        className="text-link"
                                        href={
                                            `https://preprod.cardanoscan.io/transaction/${batch.blockchainTxHash}`
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View on Cardano Explorer

                                        <ExternalLink size={16} />

                                    </a>

                                </div>

                            )}

                            <p className="muted">

                                Blockchain verification confirms
                                the integrity of the anchored
                                record, not the physical quality
                                or accuracy of the original claims.

                            </p>

                        </section>

                    </div>

                )}

            </main>

            <footer className="site-footer">
                AgriTrace | Team HashCrew | UniHack 2026
            </footer>

        </>
    );
}
