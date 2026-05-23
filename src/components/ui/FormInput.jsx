export default function FormInput({ label, name, type = 'text' }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-metallic-silver">
      <span className="uppercase tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)' }}>
        {label}
      </span>
      <input
        name={name}
        type={type}
        className="rounded-lg bg-black/30 border border-white/8 px-3 py-2 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-shadow duration-200"
      />
    </label>
  );
}
