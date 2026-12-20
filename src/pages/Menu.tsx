import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Search, Heart, X } from "lucide-react";
import { MENU } from "../data/content";
import type { MenuItem } from "../data/content";
import { useApp } from "../context/AppContext";
import { GoldRule, Tag } from "../components/ui";
import ItemModal from "../components/ItemModal";

const CATEGORIES = Object.keys(MENU);
const FILTERS = ["All", "Vegetarian", "Gluten-Free", "Seasonal", "Favorites"];

export default function Menu() {
  const { addToCart, favorites, toggleFavorite } = useApp();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<MenuItem | null>(null);
  const [activeCat, setActiveCat] = useState(CATEGORIES[0]);

  const matches = (item: MenuItem) => {
    if (query.trim() && !`${item.name} ${item.desc}`.toLowerCase().includes(query.trim().toLowerCase())) return false;
    if (filter === "All") return true;
    if (filter === "Vegetarian") return item.tags.includes("V");
    if (filter === "Gluten-Free") return item.tags.includes("GF");
    if (filter === "Seasonal") return item.tags.includes("Seasonal");
    if (filter === "Favorites") return favorites.includes(item.id);
    return true;
  };

  const visibleCategories = useMemo(() => CATEGORIES.filter((cat) => MENU[cat].some(matches)), [filter, query, favorites]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveCat(entry.target.id);
        });
      },
      { rootMargin: "-140px 0px -70% 0px" }
    );
    CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [filter, query]);

  function jumpTo(cat: string) {
    document.getElementById(cat)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <div className="text-center mb-10">
        <div className="label text-accent">The Full Menu</div>
        <h1 className="font-serif-i text-5xl text-fg mt-2">Everything's Fired to Order</h1>
      </div>

      <div className="sticky top-[64px] z-30 bg-bg/95 backdrop-blur py-3 -mx-5 px-5">
        <div className="relative max-w-sm mx-auto mb-4">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the menu…"
            className="w-full bg-surfaceRaised border border-borderc rounded-full pl-9 pr-8 py-2 text-sm outline-none focus:border-accent transition-colors"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-accent">
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex gap-2 justify-center flex-wrap mb-3">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => jumpTo(cat)} className={`label px-3 py-1.5 rounded-sm border-b-2 transition-colors ${activeCat === cat ? "border-accent text-accent" : "border-transparent text-muted hover:text-fg"}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex gap-2 justify-center flex-wrap">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`label px-3 py-1.5 rounded-full border flex items-center gap-1 transition-colors ${filter === f ? "border-accent text-accent" : "border-borderc text-muted"}`}>
              {f === "Favorites" && <Heart size={10} fill={filter === f ? "currentColor" : "none"} />}
              {f}
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        {visibleCategories.length === 0 && (
          <div className="text-center text-muted py-20">
            <p className="text-lg">Nothing matches "{query}" here.</p>
            <button onClick={() => { setQuery(""); setFilter("All"); }} className="label text-accent mt-3 underline">
              Clear search →
            </button>
          </div>
        )}
        {CATEGORIES.map((cat) => {
          const items = MENU[cat].filter(matches);
          if (items.length === 0) return null;
          return (
            <motion.div layout key={cat} id={cat} className="mb-12 scroll-mt-36">
              <h2 className="font-serif-i text-3xl text-accent mb-1">{cat}</h2>
              <GoldRule className="w-12 mb-4" />
              <div className="divide-y divide-borderc border-t border-b border-borderc">
                <AnimatePresence initial={false}>
                  {items.map((item) => {
                    const isFav = favorites.includes(item.id);
                    return (
                      <motion.div
                        layout
                        key={item.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <div className="flex items-center gap-4 py-3 px-2 hover-raise rounded cursor-pointer" onClick={() => setActive(item)}>
                          <img src={item.img} className="w-16 h-16 rounded object-cover shrink-0" alt={item.name} />
                          <div className="flex-1 min-w-0">
                            <div className="font-serif-i text-xl text-fg truncate">{item.name}</div>
                            {item.desc && <div className="text-muted text-sm truncate">{item.desc}</div>}
                            <div className="flex gap-1.5 mt-1">
                              {item.tags.map((t) => (
                                <Tag key={t}>{t}</Tag>
                              ))}
                            </div>
                          </div>
                          <span className="tabnum text-accent shrink-0">R{item.price}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(item.id);
                            }}
                            aria-label="Toggle favorite"
                            className={`shrink-0 transition-colors ${isFav ? "text-ember" : "text-muted hover:text-ember"}`}
                          >
                            <motion.span whileTap={{ scale: 1.4 }} className="block">
                              <Heart size={16} fill={isFav ? "currentColor" : "none"} />
                            </motion.span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(item, 1);
                            }}
                            className="label border border-accent text-accent px-3 py-1.5 rounded-sm hover:bg-accent hover:text-bg transition-colors shrink-0"
                          >
                            Add
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </LayoutGroup>

      <ItemModal item={active} onClose={() => setActive(null)} />
    </div>
  );
}
