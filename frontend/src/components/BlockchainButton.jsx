import { useState } from "react";

import {
    Blocks,
    ExternalLink,
    RefreshCw
} from "lucide-react";

import {
    anchorBatch,
    getBlockchainStatus
} from "../services/blockchainService";

import { getErrorMessage } from "../utils/helpers";

export default function BlockchainButton({
    batch
}) {

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [result, setResult] = useState(null);

    const [uncertain, setUncertain] =
        useState(false);

    const txHash =
        result?.txHash ||
        result?.proof?.txHash ||
        batch.blockchainTxHash;

    const handleAnchor = async () => {

        setLoading(true);
        setError("");

        try {

            const data = await anchorBatch(batch._id);

            setResult(data);

        } catch (error) {

            setUncertain(true);

            setError(
                getErrorMessage(error) +
                ". Check transaction status before retrying."
            );

        } finally {

            setLoading(false);
        }
    };

    const handleCheck = async () => {

        setLoading(true);
        setError("");

        try {

            const data =
                await getBlockchainStatus(batch._id);

            setResult(previous => ({
                ...previous,
                ...data
            }));

            if (data.submitted) {
                setUncertain(false);
            }

        } catch (error) {

            setError(getErrorMessage(error));

        } finally {

            setLoading(false);
        }
    };

    const verified =
        result?.blockchainVerified === true;

    const confirmed =
        result?.blockchainStatus === "CONFIRMED";

    return (

        <section className="panel">

            <div className="panel-heading">

                <Blocks size={25} />

                <h2>Cardano Blockchain</h2>

            </div>

            <p className="muted">
                Network: Cardano Preprod Testnet
            </p>

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            <div className={
                `alert ${
                    verified
                        ? "alert-success"
                        : confirmed
                            ? "alert-error"
                            : "alert-info"
                }`
            }>

                {verified
                    ? "Original batch data verified on Cardano"
                    : confirmed
                        ? "Blockchain proof does not match"
                        : txHash
                            ? "Transaction submitted. Check verification status."
                            : "Batch has not been anchored"}

            </div>

            {!txHash && !uncertain && (

                <button
                    className="btn btn-primary full-width"
                    disabled={loading}
                    onClick={handleAnchor}
                >

                    <Blocks size={18} />

                    {loading
                        ? "Processing..."
                        : "Save to Blockchain"}

                </button>

            )}

            <button
                className="btn btn-outline full-width"
                disabled={loading}
                onClick={handleCheck}
            >

                <RefreshCw size={17} />

                Check Blockchain Status

            </button>

            {uncertain && !txHash && (

                <p className="muted">
                    Submission outcome is uncertain.
                    Ask the administrator to reconcile
                    the wallet transaction before retrying.
                </p>

            )}

            {txHash && (

                <div className="hash-box">

                    <small>TRANSACTION HASH</small>

                    <code>{txHash}</code>

                    <a
                        className="text-link"
                        href={
                            `https://preprod.cardanoscan.io/transaction/${txHash}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View on Cardano Explorer
                        <ExternalLink size={15} />
                    </a>

                </div>

            )}

        </section>
    );
}
