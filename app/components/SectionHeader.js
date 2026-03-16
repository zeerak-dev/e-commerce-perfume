export default function SectionHeader({
    eyebrow,
    title,
    subtitle,
    centered = false,
}) {
    return (
        <div className={`section-heading ${centered ? "centered-heading" : ""}`}>
            {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
            <h2>{title}</h2>
            {subtitle ? <p>{subtitle}</p> : null}
        </div>
    );
}