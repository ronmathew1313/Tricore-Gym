export default function SectionHeader({ eyebrow, title, accent, className = '' }) {
  return (
    <div className={`text-center mb-12 sm:mb-16 ${className}`}>
      <p
        className="text-tricore-red text-sm tracking-[0.3em] uppercase mb-3"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        {eyebrow}
      </p>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-white">
        {title}{' '}
        {accent && <span className="text-tricore-red">{accent}</span>}
      </h2>
      <div className="w-20 h-1 bg-gradient-to-r from-transparent via-tricore-red to-transparent mx-auto mt-5 shadow-[0_0_20px_rgba(229,0,0,0.5)]" />
    </div>
  );
}
