import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, MessageCircle, Check } from "lucide-react";
import { Magnetic } from "./ui";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="bg-surface border-t border-borderc mt-24">
      <div className="max-w-6xl mx-auto px-5 py-14 grid sm:grid-cols-4 gap-10">
        <div className="sm:col-span-1">
          <div className="font-serif-i text-accent text-2xl mb-3">Doughed</div>
          <p className="text-sm text-muted leading-relaxed">Napoli sourdough & woodfired plates, made from scratch, in Windermere, Durban.</p>
          <div className="flex gap-3 mt-4">
            <Magnetic strength={0.4}>
              <a href="https://instagram.com/doughed_dbn" target="_blank" rel="noreferrer" data-cursor-hover className="w-9 h-9 rounded-full border border-borderc flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors">
                <Camera size={15} />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a href="https://wa.me/27793469147" target="_blank" rel="noreferrer" data-cursor-hover className="w-9 h-9 rounded-full border border-borderc flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors">
                <MessageCircle size={15} />
              </a>
            </Magnetic>
          </div>
        </div>
        <div>
          <div className="label text-accent mb-3">Visit Us</div>
          <p className="text-sm text-muted leading-relaxed">
            196 Gordon Road, Windermere
            <br />
            Durban, KwaZulu-Natal, 4001
            <br />
            <Link to="/visit" className="underline hover:text-accent transition-colors">
              Hours & map →
            </Link>
          </p>
        </div>
        <div>
          <div className="label text-accent mb-3">Get In Touch</div>
          <p className="text-sm text-muted leading-relaxed">
            WhatsApp +27 79 346 9147
            <br />
            Instagram @doughed_dbn
          </p>
        </div>
        <div>
          <div className="label text-accent mb-3">Stay in the Loop</div>
          <p className="text-sm text-muted leading-relaxed mb-3">Seasonal menu drops and first word on events — no spam, ever.</p>
          <AnimatePresence mode="wait">
            {subscribed ? (
              <motion.div key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-accent text-sm">
                <Check size={15} /> You're on the list.
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={subscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 min-w-0 bg-surfaceRaised border border-borderc rounded-sm px-3 py-2 text-sm outline-none focus:border-accent transition-colors"
                />
                <button type="submit" className="label border border-accent text-accent px-3 rounded-sm hover:bg-accent hover:text-bg transition-colors shrink-0">
                  Join
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="border-t border-borderc text-center text-[11px] text-muted py-5 px-5">© 2026 Doughed — Woodfired Dining Experiences · 196 Gordon Road, Windermere, Durban 4001 · by Our Kitchen</div>
    </footer>
  );
}
