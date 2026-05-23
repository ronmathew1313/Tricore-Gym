export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-metallic-silver">
        <p className="text-center md:text-left">© {new Date().getFullYear()} Tricore Fitness. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-white/70 text-xs uppercase tracking-widest">
          <a href="#hero" className="transition-colors duration-200 hover:text-white">Home</a>
          <a href="#facility-gallery" className="transition-colors duration-200 hover:text-white">Facility</a>
          <a href="#pricing" className="transition-colors duration-200 hover:text-white">Plans</a>
          <a href="#contact" className="transition-colors duration-200 hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}
