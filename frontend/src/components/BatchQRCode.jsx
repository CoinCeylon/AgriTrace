import {
    useState,
    useEffect
} from "react";

import QRCode from "qrcode";

import { Download, QrCode }
    from "lucide-react";

export default function BatchQRCode({
    batchCode
}) {

    const [image, setImage] = useState("");

    const [error, setError] = useState("");

    const url =
        `${window.location.origin}/verify/${encodeURIComponent(batchCode)}`;

    useEffect(() => {

        let active = true;

        QRCode.toDataURL(url, {
            width: 260,
            margin: 3,
            errorCorrectionLevel: "M"
        })

        .then(result => {
            if (active) setImage(result);
        })

        .catch(() => {
            if (active) {
                setError("QR generation failed");
            }
        });

        return () => {
            active = false;
        };

    }, [url]);

    return (

        <section className="panel qr-panel">

            <div className="panel-heading">

                <QrCode size={24} />

                <h2>Product QR Code</h2>

            </div>

            <p className="muted">
                Scan to view the product history.
            </p>

            {image && (

                <img
                    className="qr-image"
                    src={image}
                    alt={`Verification QR for ${batchCode}`}
                />

            )}

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            <p className="batch-code">
                {batchCode}
            </p>

            {image && (

                <a
                    href={image}
                    download={`${batchCode}.png`}
                    className="btn btn-outline full-width"
                >
                    <Download size={18} />
                    Download QR Code
                </a>

            )}

            <a
                href={url}
                className="text-link"
            >
                Open Verification Page
            </a>

        </section>
    );
}
