export default function ProductBottle({ product, large = false }) {
    return (
        <div className={`bottle-wrap ${large ? "bottle-wrap-large" : ""}`}>
            <div className="bottle-cap" style={{ background: product.bottle.cap }} />
            <div
                className="bottle-body"
                style={{
                    background: `linear-gradient(180deg, ${product.bottle.colors[0]}, ${product.bottle.colors[1]})`,
                }}
            >
                <div className="bottle-label">
                    <span className="bottle-brand">SCABO</span>
                    <strong>{product.shortLabel}</strong>
                </div>
            </div>
        </div>
    );
}