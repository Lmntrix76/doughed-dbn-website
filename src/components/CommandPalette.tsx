import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft, Compass, UtensilsCrossed } from "lucide-react";
import { ALL_ITEMS } from "../data/content";

type Entry = { type: "page" | "item"; label: string; sub?: string; go: string; img?: string };

const PAGES: Entry[] = [
  { type: "page", label: "Home", go: "/" },
  { type: "page", label: "Menu", go: "/menu" },
  { type: "page", label: "Order Online", go: "/order" },
  { type: "page", label: "Reservations", go: "/reservations" },
  { type: "page", label: "Our Story", go: "/our-story" },
  { type: "page", label: "Gallery", go: "/gallery" },
  { type: "page", label: "Visit & Contact", go: "/visit" },
  { type: "page", label: "Account", go: "/account" },
];

const ITEM_ENTRIES: Entry[] = ALL_ITEMS.map((i) => ({
  type: "item",
  label: i.name,
  sub: `R${i.price}`,
  go: "/menu",
  img: i.img,
}));

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = [...PAGES, ...ITEM_ENTRIES];
    if (!q) return PAGES;
    return pool.filter((e) => e.label.toLowerCase().includes(q) || e.sub?.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    function onOpenEvent() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setCursor(0), [query]);

  function select(entry: Entry) {
    navigate(entry.go);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter" && results[cursor]) {
      select(results[cursor]);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[210] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="w-full max-w-lg bg-surfaceRaised border border-borderc rounded-md shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-borderc">
              <Search size={16} className="text-muted shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search pages or menu items…"
                className="bg-transparent flex-1 outline-none text-sm text-fg placeholder:text-muted"
              />
              <kbd className="label text-[9px] text-muted border border-borderc rounded px-1.5 py-0.5">ESC</kbd>
            </div>
            <div className="max-h-80 overflow-y-auto py-2">
              {results.length === 0 && <div className="px-4 py-6 text-center text-muted text-sm">Nothing found — try "pizza" or "hours".</div>}
              {results.map((r, i) => (
                <button
                  key={r.type + r.label}
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => select(r)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${i === cursor ? "bg-accent/10" : ""}`}
                >
                  {r.img ? (
                    <img src={r.img} className="w-8 h-8 rounded object-cover shrink-0" alt="" />
                  ) : (
                    <span className="w-8 h-8 rounded bg-surface border border-borderc flex items-center justify-center shrink-0 text-accent">
                      {r.type === "page" ? <Compass size={14} /> : <UtensilsCrossed size={14} />}
                    </span>
                  )}
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm text-fg truncate">{r.label}</span>
                    {r.sub && <span className="block text-xs text-muted tabnum">{r.sub}</span>}
                  </span>
                  {i === cursor && <CornerDownLeft size={13} className="text-accent shrink-0" />}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useCommandPaletteHint() {
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPod|iPad/.test(navigator.platform || navigator.userAgent);
  return isMac ? "⌘K" : "Ctrl K";
}
