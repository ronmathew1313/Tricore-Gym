import { motion } from 'framer-motion';

function Input({ label, name, type = 'text' }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-metallic-silver">
      <span className="uppercase tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)' }}>{label}</span>
      <input
        name={name}
        type={type}
        className="rounded-lg bg-black/30 border border-white/8 px-3 py-2 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-shadow duration-200"
      />
    </label>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.header className="mb-8 text-center" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading">Contact TRICORE</h2>
          <p className="mt-2 text-metallic-silver">Questions? Bookings? We'll get back to you fast.</p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gradient-to-b from-black/30 to-black/20 p-6 rounded-2xl border border-white/6 backdrop-blur-md">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Name" name="name" />
              <Input label="Email" name="email" type="email" />
              <Input label="Phone" name="phone" />
              <label className="flex flex-col gap-2 text-sm text-metallic-silver">
                <span className="uppercase tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)' }}>Fitness Goal</span>
                <select className="rounded-lg bg-black/30 border border-white/8 px-3 py-2">
                  <option>Lose weight</option>
                  <option>Build muscle</option>
                  <option>Improve conditioning</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-2 text-sm text-metallic-silver">
                <span className="uppercase tracking-wide" style={{ fontFamily: 'var(--font-rajdhani)' }}>Message</span>
                <textarea className="rounded-lg bg-black/30 border border-white/8 px-3 py-3 h-32 resize-none" />
              </label>

              <div className="sm:col-span-2 flex items-center justify-end">
                <button type="submit" className="px-6 py-3 bg-tricore-red text-white rounded-xl shadow-[0_8px_40px_rgba(229,0,0,0.25)]">Send Message</button>
              </div>
            </form>
          </div>

          <aside className="p-6 rounded-2xl bg-black/30 border border-white/6 backdrop-blur-md">
            <h4 className="font-bold" style={{ fontFamily: 'var(--font-rajdhani)' }}>Visit Us</h4>
            <p className="text-metallic-silver mt-2">123 Core Street<br/>Fitness City, FC 01234</p>

            <div className="mt-4">
              <h5 className="text-sm font-semibold">Business Hours</h5>
              <p className="text-metallic-silver">Mon-Fri: 5:00am - 10:00pm<br/>Sat-Sun: 6:00am - 8:00pm</p>
            </div>

            <div className="mt-4">
              <h5 className="text-sm font-semibold">Contact</h5>
              <p className="text-metallic-silver">Phone: (555) 555-0123<br/>Email: hello@tricore.fit</p>
            </div>

            <div className="mt-6">
              <div className="w-full h-36 bg-black/20 rounded-lg flex items-center justify-center text-metallic-silver">Map placeholder</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
