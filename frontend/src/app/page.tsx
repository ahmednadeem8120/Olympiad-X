import Countdown from '@/components/Countdown';
import StatCounter from '@/components/StatCounter';
import Reveal from '@/components/Reveal';
import { EVENTS, SCHEDULE, TICKETS, SCHOOLS, FAQ } from '@/lib/data';

const EVENT_DATE = '2026-11-14T09:00:00+05:00';

export default function Home() {
  return (
    <main className="relative">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 sm:px-10 py-5 glass">
        <span className="font-display font-black text-xl tracking-tight">
          OLYMPIAD <span className="gold-text">X</span>
        </span>
        <div className="hidden md:flex gap-8 text-sm text-white/70">
          <a href="#about" className="hover:text-gold transition">About</a>
          <a href="#events" className="hover:text-gold transition">Events</a>
          <a href="#schedule" className="hover:text-gold transition">Schedule</a>
          <a href="#tickets" className="hover:text-gold transition">Tickets</a>
          <a href="#faq" className="hover:text-gold transition">FAQ</a>
        </div>
        <a href="/register" className="rounded-full bg-gold text-ink px-5 py-2 text-sm font-semibold hover:bg-amber transition">
          Register
        </a>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <p className="tracking-[0.4em] uppercase text-xs sm:text-sm text-gold/80 mb-6">
          The City School · Capital Campus Islamabad
        </p>
        <h1 className="font-display font-black leading-[0.95] text-6xl sm:text-8xl lg:text-[10rem]">
          OLYMPIAD <span className="gold-text">X</span>
        </h1>
        <p className="mt-6 max-w-xl text-white/60 text-lg">
          Eighteen arenas. One legend in the making. The largest inter-school Olympiad in the capital.
        </p>
        <div className="mt-10"><Countdown target={EVENT_DATE} /></div>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a href="/register" className="rounded-full bg-gold text-ink px-8 py-3.5 font-semibold hover:bg-amber transition hover:scale-105">
            Register to Compete
          </a>
          <a href="/tickets" className="rounded-full glass px-8 py-3.5 font-semibold hover:border-gold transition">
            Buy Spectator Tickets
          </a>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 px-6 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        <StatCounter to={18} label="Competitions" suffix="+" />
        <StatCounter to={48} label="Partner Schools" />
        <StatCounter to={5000} label="Participants" suffix="+" />
        <StatCounter to={2000000} label="Prize Pool (PKR)" />
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto text-center">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-6xl font-black mb-6">Where champions <span className="gold-text">rise</span>.</h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Olympiad X brings together the brightest students across sport, science, technology, art, and
            enterprise for three days of relentless competition. From the cricket pitch to the robotics arena,
            from the debate floor to the e-sports stage — this is where talent meets its proving ground.
          </p>
        </Reveal>
      </section>

      {/* FEATURED EVENTS */}
      <section id="events" className="py-24 px-6 max-w-6xl mx-auto">
        <Reveal><h2 className="font-display text-4xl sm:text-6xl font-black text-center mb-14">Featured <span className="gold-text">Events</span></h2></Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {EVENTS.map((e, i) => (
            <Reveal key={e.name} delay={(i % 6) * 0.05}>
              <div className="glass rounded-2xl p-5 text-center hover:scale-105 hover:border-gold transition-all duration-300 group h-full">
                <div className="text-4xl mb-3 group-hover:scale-110 transition">{e.icon}</div>
                <div className="font-semibold text-sm">{e.name}</div>
                <div className="text-[10px] uppercase tracking-wider text-gold/60 mt-1">{e.cat}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SCHEDULE */}
      <section id="schedule" className="py-24 px-6 max-w-5xl mx-auto">
        <Reveal><h2 className="font-display text-4xl sm:text-6xl font-black text-center mb-14">Three Days. <span className="gold-text">One Stage.</span></h2></Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {SCHEDULE.map((d, i) => (
            <Reveal key={d.day} delay={i * 0.1}>
              <div className="glass rounded-3xl p-7 h-full">
                <div className="text-gold font-display font-black text-2xl">{d.day}</div>
                <div className="font-semibold mt-1 mb-4">{d.title}</div>
                <ul className="space-y-2 text-white/60 text-sm">
                  {d.items.map((it) => <li key={it} className="flex gap-2"><span className="text-gold">›</span>{it}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TICKETS / PRIZE */}
      <section id="tickets" className="py-24 px-6 max-w-5xl mx-auto">
        <Reveal><h2 className="font-display text-4xl sm:text-6xl font-black text-center mb-14">Get Your <span className="gold-text">Pass</span></h2></Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {TICKETS.map((t, i) => (
            <Reveal key={t.type} delay={i * 0.1}>
              <div className={`rounded-3xl p-8 h-full flex flex-col ${i === 1 ? 'glass border-gold scale-[1.03]' : 'glass'}`}>
                <div className="font-display font-black text-2xl">{t.type}</div>
                <div className="gold-text font-display text-4xl font-black my-4">{t.price}</div>
                <ul className="space-y-2 text-white/60 text-sm flex-1">
                  {t.perks.map((p) => <li key={p} className="flex gap-2"><span className="text-gold">✓</span>{p}</li>)}
                </ul>
                <a href="/tickets" className="mt-6 rounded-full bg-gold text-ink py-2.5 text-center font-semibold hover:bg-amber transition">Select</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SCHOOLS */}
      <section className="py-24 px-6 max-w-5xl mx-auto text-center">
        <Reveal><h2 className="font-display text-4xl sm:text-6xl font-black mb-12">Participating <span className="gold-text">Schools</span></h2></Reveal>
        <div className="flex flex-wrap justify-center gap-3">
          {SCHOOLS.map((s, i) => (
            <Reveal key={s} delay={(i % 6) * 0.04}>
              <span className="glass rounded-full px-5 py-2.5 text-sm text-white/70 hover:border-gold hover:text-gold transition">{s}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <Reveal><h2 className="font-display text-4xl sm:text-6xl font-black text-center mb-12">Questions</h2></Reveal>
        <div className="space-y-4">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <details className="glass rounded-2xl p-6 group">
                <summary className="cursor-pointer font-semibold flex justify-between items-center list-none">
                  {f.q}<span className="text-gold group-open:rotate-45 transition">+</span>
                </summary>
                <p className="text-white/60 text-sm mt-3 leading-relaxed">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="py-16 px-6 border-t border-white/10 text-center">
        <div className="font-display font-black text-2xl mb-3">OLYMPIAD <span className="gold-text">X</span></div>
        <p className="text-white/50 text-sm">The City School, Capital Campus Islamabad</p>
        <p className="text-white/40 text-sm mt-1">olympiad@capitalcampus.edu.pk · +92 51 000 0000</p>
        <div className="flex justify-center gap-6 mt-6 text-sm text-white/60">
          <a href="https://www.instagram.com/cityolympiad.vi/" className="hover:text-gold transition">Instagram</a>
          <a href="#" className="hover:text-gold transition">Media Center</a>
          <a href="#" className="hover:text-gold transition">Sponsors</a>
        </div>
        <p className="text-white/30 text-xs mt-8">© 2026 Olympiad X. All rights reserved.</p>
      </footer>
    </main>
  );
}
