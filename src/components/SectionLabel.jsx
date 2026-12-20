// Numbered gold label shared by every section, for example "01 / About".
// The section name comes from data.js; only the number is passed in.
export default function SectionLabel({ number, children, className = '' }) {
  return (
    <p className={`eyebrow section-label ${className}`.trim()}>
      {number} <span aria-hidden="true">/</span> {children}
    </p>
  )
}
