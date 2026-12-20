import { useEffect, useState } from "react";
import { GALLERY } from "../data/content";
import { Reveal } from "../components/ui";

const TABS = Object.keys(GALLERY);

type Lightbox = { imgs: string[]; idx: number } | null;

export default function Gallery() {
  const [tab, setTab] = useState(TABS[0]);
  const [lightbox, setLightbox] = useState<Lightbox>(null);

  useEffect(() => {
    if (!lightbox) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((l) => (l ? { ...l, idx: (l.idx - 1 + l.imgs.length) % l.imgs.length } : l));
      if (e.key === "ArrowRight") setLightbox((l) => (l ? { ...l, idx: (l.idx + 1) % l.imgs.length } : l));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="text-center mb-10">
        <div className="label text-accent">Gallery</div>
        <h1 className="font-serif-i text-5xl text-fg mt-2">Doughed, In Detail</h1>
      </div>

      <div className="flex gap-2 justify-center mb-8 flex-wrap">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`label px-4 py-2 rounded-full border ${tab === t ? "border-accent text-accent" : "border-borderc text-muted"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="columns-2 sm:columns-3 gap-3 space-y-3">
        {GALLERY[tab].map((src, i) => (
          <Reveal key={tab + i} delay={(i % 6) * 0.06} className="block w-full break-inside-avoid">
            <button onClick={() => setLightbox({ imgs: GALLERY[tab], idx: i })} className="block w-full rounded-md overflow-hidden group relative">
              <img src={src} className="w-full object-cover group-hover:opacity-80 transition" alt="" />
            </button>
          </Reveal>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 bg-black/85 z-[95] flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <img src={lightbox.imgs[lightbox.idx]} className="max-h-[85vh] max-w-full rounded-md" onClick={(e) => e.stopPropagation()} alt="" />
          <button className="absolute top-5 right-6 text-fg text-2xl" onClick={() => setLightbox(null)}>✕</button>
          <button
            className="absolute left-4 text-fg text-3xl"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((l) => (l ? { ...l, idx: (l.idx - 1 + l.imgs.length) % l.imgs.length } : l));
            }}
          >
            ‹
          </button>
          <button
            className="absolute right-4 text-fg text-3xl"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((l) => (l ? { ...l, idx: (l.idx + 1) % l.imgs.length } : l));
            }}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
