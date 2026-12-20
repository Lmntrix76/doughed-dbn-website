import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Trophy } from "lucide-react";
import { MENU, TESTIMONIALS, STATS, ACCOLADES } from "../data/content";
import { GoldButton, GhostButton, GoldRule, Chip, Reveal, FlourDust, TiltCard, AnimatedCounter, Marquee } from "../components/ui";

const HERO_CHIPS = ["72-Hour Sourdough", "Wood-Fired", "Gluten-Free Available", "Dog Friendly Patio", "Booking Essential"];
const GALLERY_STRIP = ["/images/heart-pizza.jpg", "/images/mocktails-tray.jpg", "/images/tiramisu.jpg", "/images/patio-evening.jpg", "/images/cannoli.jpg"];

export default function Home() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <div>
      <section ref={heroRef} className="relative h-[92vh] min-h-[560px] flex items-end justify-center overflow-hidden">
        <motion.img
          src="/images/hero-oven.jpg"
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Doughed's wood-fired oven"
        />
        <motion.div
          style={{ opacity: heroOpacity, background: "linear-gradient(to bottom, rgba(14,21,38,0.78) 0%, rgba(14,21,38,0.18) 35%, rgba(14,21,38,0.18) 58%, rgba(14,21,38,0.95) 100%)" }}
          className="absolute inset-0"
        />
        <motion.div
          className="absolute left-1/2 top-[38%] -translate-x-1/2 w-72 h-72 rounded-full bg-ember/30 blur-3xl"
          animate={{ opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <FlourDust />
        <motion.div style={{ y: contentY }} className="relative z-10 flex flex-col items-center text-center px-5 pb-[8vh] max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="label text-accent">
            Napoli Sourdough · Windermere, Durban
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif-i text-fg leading-[0.88] mt-3"
            style={{ fontSize: "clamp(46px,9vw,120px)" }}
          >
            Woodfired.
            <br />
            <span className="text-accent">From Scratch.</span> Always.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-fg/80 font-light mt-5 max-w-lg">
            72-hour fermented sourdough, a wood-burning oven, and a menu that changes with what's good this week — ranked 9th in the world at the 2025 Pizza World Championship in Parma.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }} className="flex gap-3 mt-7">
            <GoldButton onClick={() => navigate("/order")}>Order Online →</GoldButton>
            <GhostButton onClick={() => navigate("/reservations")}>Book a Table</GhostButton>
          </motion.div>
          <div className="flex flex-wrap gap-2 justify-center mt-8">
            {HERO_CHIPS.map((c, i) => (
              <motion.div key={c} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}>
                <Chip>{c}</Chip>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <div className="border-y border-borderc bg-surface/60 py-3">
        <Marquee items={ACCOLADES} />
      </div>

      <section className="max-w-6xl mx-auto px-5 py-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="font-serif-i text-4xl sm:text-5xl text-accent">
                <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="label text-muted mt-2">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-24">
        <div className="mb-8">
          <h2 className="font-serif-i text-4xl text-fg">Where to Start</h2>
          <GoldRule className="w-16 mt-3" />
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {[MENU.Pizza[0], MENU.Pizza[1], MENU.Dolci[0]].map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <TiltCard className="text-left rounded-md overflow-hidden border border-borderc block group" >
                <Link to="/menu" data-cursor-hover className="block">
                  <div className="overflow-hidden">
                    <motion.img
                      src={item.img}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                      className="w-full h-56 object-cover"
                      alt={item.name}
                    />
                  </div>
                  <div className="p-4 bg-surface">
                    <div className="font-serif-i text-2xl text-fg group-hover:text-accent transition-colors">{item.name}</div>
                    <div className="text-accent tabnum mt-1">R{item.price}</div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface border-y border-borderc relative overflow-hidden">
        <motion.div
          className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-accent/10 blur-3xl"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <Reveal className="max-w-4xl mx-auto px-5 py-16 text-center relative">
          <motion.div initial={{ rotate: -12, scale: 0.8 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 12 }}>
            <Trophy className="mx-auto text-accent mb-3" size={34} />
          </motion.div>
          <h3 className="font-serif-i text-3xl text-fg">9th in the World, Pizza Classica</h3>
          <p className="label text-accent mt-2">Campionato Mondiale della Pizza, Parma 2025</p>
          <p className="text-muted font-light mt-4 max-w-xl mx-auto">Local legends David and Ishara Chetty took a dough recipe built in a Durban kitchen and put it up against 50+ countries. It placed top ten.</p>
        </Reveal>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-24">
        <h2 className="font-serif-i text-4xl text-fg mb-8">From the Gallery</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2">
          {GALLERY_STRIP.map((src, i) => (
            <Reveal key={src} delay={i * 0.08} className="shrink-0">
              <Link to="/gallery" data-cursor-hover className="w-64 h-80 rounded-md overflow-hidden hover-raise block relative group">
                <motion.img src={src} whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }} className="w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-24">
        <h2 className="font-serif-i text-4xl text-fg mb-10">What People Say</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.12} className="bg-surface border border-borderc rounded-md p-6 hover-raise">
              <div className="text-accent mb-3 tracking-wider">★★★★★</div>
              <p className="font-serif-i text-xl text-fg/90 leading-snug">"{t.quote}"</p>
              <p className="label text-muted mt-4">{t.name}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-accent text-bg relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-5 py-16 text-center relative">
          <h3 className="font-serif-i text-4xl">Table's Waiting.</h3>
          <p className="mt-3 font-light max-w-lg mx-auto">We keep it small on purpose — 45 seats between the dining room and the garden. Reserve direct, no third-party fees.</p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            data-cursor-hover
            onClick={() => navigate("/reservations")}
            className="mt-6 bg-bg text-fg px-7 py-3 rounded-sm font-sans text-sm hover:brightness-125 transition"
          >
            Reserve a Table →
          </motion.button>
          <p className="text-xs mt-4 opacity-70">Booking essential · Outdoor seating · Gluten-free available</p>
        </div>
      </section>
    </div>
  );
}
