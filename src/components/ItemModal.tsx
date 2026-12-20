import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import type { MenuItem } from "../data/content";
import { useApp } from "../context/AppContext";
import { GoldButton, Tag } from "./ui";

export default function ItemModal({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const { addToCart, favorites, toggleFavorite } = useApp();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(item?.img);

  useEffect(() => {
    setQty(1);
    setImg(item?.img);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  const isFav = item ? favorites.includes(item.id) : false;

  return (
    <AnimatePresence>
      {item && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] bg-black/70 flex items-end sm:items-center justify-center" onClick={onClose}>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="bg-surfaceRaised w-full sm:max-w-lg sm:rounded-md overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden">
              <img src={img || item.img} className="w-full h-64 object-cover" alt={item.name} />
              <button
                onClick={() => toggleFavorite(item.id)}
                aria-label="Toggle favorite"
                className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur bg-bg/50 flex items-center justify-center transition-colors ${isFav ? "text-ember" : "text-fg/80 hover:text-ember"}`}
              >
                <motion.span whileTap={{ scale: 1.4 }} className="block">
                  <Heart size={17} fill={isFav ? "currentColor" : "none"} />
                </motion.span>
              </button>
            </div>
            {item.img2 && (
              <div className="flex gap-2 px-4 pt-3">
                <button onClick={() => setImg(item.img)} className={`w-12 h-12 rounded overflow-hidden border transition-colors ${img === item.img ? "border-accent" : "border-transparent"}`}>
                  <img src={item.img} className="w-full h-full object-cover" alt="" />
                </button>
                <button onClick={() => setImg(item.img2)} className={`w-12 h-12 rounded overflow-hidden border transition-colors ${img === item.img2 ? "border-accent" : "border-transparent"}`}>
                  <img src={item.img2} className="w-full h-full object-cover" alt="" />
                </button>
              </div>
            )}
            <div className="p-5">
              <div className="flex items-start justify-between">
                <h3 className="font-serif-i text-2xl text-fg">{item.name}</h3>
                <span className="tabnum text-accent text-lg">R{item.price}</span>
              </div>
              {item.desc && <p className="text-muted text-sm mt-2">{item.desc}</p>}
              <div className="flex gap-2 mt-3">
                {item.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center border border-borderc rounded-sm">
                  <button className="px-3 py-2 hover:text-accent transition-colors" onClick={() => setQty((q) => Math.max(1, q - 1))}>–</button>
                  <span className="px-3 tabnum">{qty}</span>
                  <button className="px-3 py-2 hover:text-accent transition-colors" onClick={() => setQty((q) => Math.min(10, q + 1))}>+</button>
                </div>
                <span className="text-muted text-sm">
                  Subtotal: <span className="tabnum text-fg">R{item.price * qty}</span>
                </span>
              </div>
              <GoldButton
                className="w-full mt-5"
                onClick={() => {
                  addToCart(item, qty);
                  onClose();
                }}
              >
                Add to Order — R{item.price * qty}
              </GoldButton>
              <button onClick={onClose} className="w-full text-center text-muted text-sm mt-3 hover:text-fg transition-colors">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
