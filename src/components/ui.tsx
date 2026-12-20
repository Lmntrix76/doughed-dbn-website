import { useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useInView, AnimatePresence } from "framer-motion";
import { useApp } from "../context/AppContext";

export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 14, mass: 0.4 });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      {children}
    </motion.div>
  );
}

export function GoldButton({ children, onClick, className = "", type = "button", disabled, magnetic = true }: { children: ReactNode; onClick?: () => void; className?: string; type?: "button" | "submit"; disabled?: boolean; magnetic?: boolean }) {
  const btn = (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      data-cursor-hover
      className={`relative bg-accent text-bg font-sans font-medium text-sm px-6 py-3 rounded-sm overflow-hidden group transition disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
      <span className="relative">{children}</span>
    </motion.button>
  );
  if (!magnetic || disabled) return btn;
  return <Magnetic strength={0.25}>{btn}</Magnetic>;
}

export function GhostButton({ children, onClick, className = "" }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <Magnetic strength={0.25}>
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        data-cursor-hover
        className={`border border-fg/40 text-fg font-sans text-sm px-6 py-3 rounded-sm hover:border-accent hover:text-accent transition-colors ${className}`}
      >
        {children}
      </motion.button>
    </Magnetic>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  return <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.34, 1.4, 0.64, 1] }} style={{ transformOrigin: "left" }} className={`h-px bg-accent ${className}`} />;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="label border border-accent/50 text-accent px-3 py-1.5 rounded-full whitespace-nowrap">{children}</span>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="label border border-accent/40 text-accent/90 px-1.5 py-0.5 rounded">{children}</span>;
}

export function FlourDust({ count = 14 }: { count?: number }) {
  const dots = useMemo(
    () => Array.from({ length: count }).map(() => ({ left: Math.random() * 100, delay: Math.random() * 12, dur: 10 + Math.random() * 8, bottom: Math.random() * 100 })),
    [count]
  );
  return (
    <div className="flour-dust">
      {dots.map((d, i) => (
        <span key={i} style={{ left: `${d.left}%`, bottom: `${d.bottom}%`, animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }} />
      ))}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

/** Tilts its content toward the cursor for a subtle 3D "held in hand" feel. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Counts up from 0 to `value` once it scrolls into view. */
export function AnimatedCounter({ value, suffix = "", prefix = "", duration = 1.4 }: { value: number; suffix?: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useMemo(() => {
    if (!inView) return;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className="tabnum">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/** Infinite horizontal ticker, pauses on hover. */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const loop = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap group ${className}`}>
      <div className="marquee-track inline-flex group-hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <span key={i} className="mx-6 label text-accent/80 inline-flex items-center gap-6">
            {t}
            <span className="text-accent/30">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Toast() {
  const { toast } = useApp();
  return (
    <div className="fixed top-20 left-1/2 z-[100] pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12, x: "-50%", scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 24 }}
            className="bg-surfaceRaised border border-accent/40 text-fg text-sm px-5 py-3 rounded-sm shadow-xl whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DoughLoader({ small = false }: { small?: boolean }) {
  return <div className="dough-loader" style={small ? { width: 16, height: 16 } : {}} />;
}
