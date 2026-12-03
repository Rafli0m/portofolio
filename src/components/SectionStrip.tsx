interface SectionStripProps {
  label: string;
  nextHref: string;
  nextLabel: string;
}

export default function SectionStrip({ label, nextHref, nextLabel }: SectionStripProps) {
  return (
    <div className="section-strip">
      <span className="section-strip-title">{label}</span>
      <span className="section-strip-line" aria-hidden="true" />
      <a href={nextHref} className="circle-arrow-btn" aria-label={nextLabel}>
        <span className="material-symbols-outlined" aria-hidden="true">
          chevron_right
        </span>
      </a>
    </div>
  );
}
