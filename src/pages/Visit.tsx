import { useState } from "react";
import { MapPin } from "lucide-react";
import { HOURS } from "../data/content";
import { GoldButton } from "../components/ui";

export default function Visit() {
  const [msg, setMsg] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <div className="text-center mb-12">
        <div className="label text-accent">Visit & Contact</div>
        <h1 className="font-serif-i text-5xl text-fg mt-2">Find Us in Windermere</h1>
      </div>
      <div className="grid sm:grid-cols-2 gap-10">
        <div>
          <h3 className="label text-accent mb-2">Address</h3>
          <p className="text-fg/90 mb-6">
            196 Gordon Road, Windermere
            <br />
            Durban, KwaZulu-Natal, 4001
            <br />
            <span className="text-muted text-sm">Opposite McDonald's, just off Florida Road</span>
          </p>
          <h3 className="label text-accent mb-2">Hours</h3>
          <table className="w-full text-sm mb-6">
            <tbody>
              {HOURS.map((h) => (
                <tr key={h.d} className="border-b border-borderc">
                  <td className="py-1.5 text-fg/80">{h.d}</td>
                  <td className={`py-1.5 text-right ${h.h === "Closed" ? "text-muted" : "text-accent"}`}>{h.h}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-muted mb-6">Open on public holidays; Saturday hours run on the Sunday before if a holiday falls on a Monday.</p>
          <h3 className="label text-accent mb-2">Get in Touch</h3>
          <a href="https://wa.me/27793469147" target="_blank" rel="noreferrer">
            <GoldButton className="mb-2 w-full">WhatsApp Us →</GoldButton>
          </a>
          <p className="text-muted text-sm mt-2">
            Instagram <span className="text-accent">@doughed_dbn</span>
          </p>
        </div>
        <div>
          <div className="w-full h-56 rounded-md bg-surface border border-borderc flex items-center justify-center mb-6 relative overflow-hidden">
            <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(#2b3550 1px, transparent 1px), linear-gradient(90deg, #2b3550 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: 0.4 }} />
            <div className="text-center relative z-10">
              <MapPin className="mx-auto text-accent mb-1" size={26} />
              <div className="text-muted text-xs mt-1">196 Gordon Road, Windermere, Durban</div>
            </div>
          </div>
          {sent ? (
            <div className="text-center border border-accent/40 rounded-md p-6">
              <div className="text-3xl mb-2">✓</div>
              <p className="text-fg">Thanks — we'll be in touch shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-3"
            >
              <input required placeholder="Name" value={msg.name} onChange={(e) => setMsg({ ...msg, name: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
              <input required type="email" placeholder="Email" value={msg.email} onChange={(e) => setMsg({ ...msg, email: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
              <textarea required placeholder="Message" rows={4} value={msg.message} onChange={(e) => setMsg({ ...msg, message: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
              <GoldButton type="submit">Send Message →</GoldButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
