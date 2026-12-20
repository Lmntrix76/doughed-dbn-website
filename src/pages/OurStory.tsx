import { Trophy } from "lucide-react";
import { Reveal } from "../components/ui";

const TEAM = ["/images/team1.jpg", "/images/team2.jpg", "/images/barista.jpg", "/images/dough-hands.jpg"];
const STEPS: [string, string, string][] = [
  ["01", "Mix", "Flour, water, salt, and a starter — nothing else."],
  ["02", "72-Hour Cold Ferment", "Slow fermentation for flavour and digestibility."],
  ["03", "Wood Oven", "Fired hot, cooked fast, blistered crust."],
];

export default function OurStory() {
  return (
    <div className="max-w-5xl mx-auto px-5 py-20">
      <div className="text-center mb-14">
        <div className="label text-accent">Our Story</div>
        <h1 className="font-serif-i text-5xl text-fg mt-2">Two Nonnas and a Honeymoon</h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-10 items-center mb-20">
        <Reveal>
          <p className="text-fg/80 font-light leading-relaxed">
            David and Ishara Chetty went to Italy on their honeymoon and fell for the way Naples grandmothers made pizza from their home kitchens — time-tested recipes, no shortcuts, just dough that had been given the time it needed. That
            trip became Doughed, opened on a converted double-garage-and-garden site just off Florida Road in Durban.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <img src="/images/dough-hands.jpg" className="w-full h-80 object-cover rounded-md" alt="Hands working sourdough" />
        </Reveal>
      </div>

      <Reveal className="bg-surface border border-borderc rounded-md p-10 text-center mb-20">
        <Trophy className="mx-auto text-accent mb-3" size={34} />
        <h3 className="font-serif-i text-3xl text-fg">Parma, 2025 — 9th in the World</h3>
        <p className="text-muted font-light mt-4 max-w-2xl mx-auto">
          The Chettys took their Durban-built dough recipe to the Campionato Mondiale della Pizza in Parma, Italy, and placed 9th in the Pizza Classica category against entrants from over 50 countries. "If someone told us a few years ago
          that a recipe we tweaked in our Durban kitchen would take us to Italy and earn a global ranking," they've said, "we would've laughed, wiped flour off our faces, and carried on making pizzas."
        </p>
      </Reveal>

      <h3 className="font-serif-i text-3xl text-fg mb-6 text-center">Meet the Team</h3>
      <div className="grid sm:grid-cols-4 gap-4 mb-20">
        {TEAM.map((src, i) => (
          <Reveal key={src} delay={i * 0.08}>
            <img src={src} className="w-full h-48 object-cover rounded-md hover-raise" alt="" />
          </Reveal>
        ))}
      </div>

      <h3 className="font-serif-i text-3xl text-fg mb-6 text-center">The Dough</h3>
      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        {STEPS.map(([n, t, d]) => (
          <Reveal key={n} className="text-center">
            <div className="font-serif-i text-4xl text-accent">{n}</div>
            <div className="text-fg mt-2">{t}</div>
            <div className="text-muted text-sm mt-1">{d}</div>
          </Reveal>
        ))}
      </div>
      <img src="/images/hero-oven.jpg" className="w-full h-96 object-cover rounded-md" alt="Wood-fired oven" />
    </div>
  );
}
