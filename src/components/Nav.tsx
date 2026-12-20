import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, Menu as MenuIcon, X, User as UserIcon, Search, Heart } from "lucide-react";
import { useApp } from "../context/AppContext";
import { GoldButton } from "./ui";
import { useCommandPaletteHint } from "./CommandPalette";

const LINKS: [string, string][] = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/order", "Order"],
  ["/reservations", "Reservations"],
  ["/our-story", "Our Story"],
  ["/gallery", "Gallery"],
];

export default function Nav() {
  const { cart, user, favorites } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const kbdHint = useCommandPaletteHint();
  const count = cart.reduce((a, i) => a + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md bg-bg/85 border-b border-borderc transition-all ${scrolled ? "py-2" : "py-4"}`}>
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" data-cursor-hover>
          <motion.img
            src="/images/logo.jpg"
            alt="Doughed logo"
            whileHover={{ rotate: 12 }}
            transition={{ type: "spring", stiffness: 300, damping: 12 }}
            className="w-10 h-10 rounded-full object-cover border border-accent/40"
          />
          <span className="font-serif-i text-accent text-xl hidden sm:block">Doughed</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} data-cursor-hover className={`label relative py-1 transition-colors ${location.pathname === to ? "text-accent" : "text-fg/70 hover:text-fg"}`}>
              {label}
              {location.pathname === to && (
                <motion.span layoutId="nav-underline" className="absolute left-0 right-0 -bottom-0.5 h-px bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            title="Search"
            data-cursor-hover
            className="hidden md:flex items-center gap-1.5 w-9 h-9 rounded-full border border-fg/30 text-fg/70 hover:border-accent hover:text-accent transition-colors items-center justify-center"
          >
            <Search size={15} />
          </button>
          <Link to="/menu" title="Favorites" data-cursor-hover className="relative w-9 h-9 rounded-full border border-fg/30 hidden sm:flex items-center justify-center text-fg/80 hover:border-accent hover:text-accent transition-colors">
            <Heart size={15} fill={favorites.length ? "currentColor" : "none"} />
            {favorites.length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-accent text-bg text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">{favorites.length}</span>}
          </Link>
          <Link to="/account" title="Account" data-cursor-hover className={`w-9 h-9 rounded-full border flex items-center justify-center text-xs label transition-colors ${location.pathname === "/account" ? "border-accent text-accent" : "border-fg/30 text-fg/70 hover:border-accent hover:text-accent"}`}>
            {user ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2) : <UserIcon size={15} />}
          </Link>
          <Link to="/order" data-cursor-hover className="relative w-9 h-9 rounded-full border border-fg/30 flex items-center justify-center text-fg/80 hover:border-accent hover:text-accent transition-colors">
            <ShoppingCart size={16} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="absolute -top-1.5 -right-1.5 bg-accent text-bg text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <GoldButton onClick={() => navigate("/reservations")} className="hidden md:inline-block !py-2 !px-4 !text-xs">
            Book a Table →
          </GoldButton>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="md:hidden text-fg/70"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <button className="lg:hidden text-fg" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? "x" : "menu"} initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.15 }} className="block">
                {open ? <X size={20} /> : <MenuIcon size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <span className="hidden md:inline-block label text-muted/50 text-[9px] border border-borderc rounded px-1.5 py-0.5">{kbdHint}</span>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="lg:hidden overflow-hidden"
          >
            <div className="mt-4 px-5 flex flex-col gap-1 pb-4">
              {LINKS.map(([to, label], i) => (
                <motion.div key={to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link to={to} className={`label block py-2 ${location.pathname === to ? "text-accent" : "text-fg/70"}`}>
                    {label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
