import { useState } from "react";
import { useApp } from "../context/AppContext";
import type { Reservation } from "../context/AppContext";
import { GoldButton, GhostButton } from "../components/ui";

export default function Reservations() {
  const { addReservation } = useApp();
  const [form, setForm] = useState({ date: "", time: "", party: 2, occasion: "" });
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);
  const today = new Date().toISOString().slice(0, 10);
  const dayName = form.date ? new Date(form.date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long" }) : "";
  const closedDay = dayName === "Monday" || dayName === "Tuesday";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.date || !form.time || closedDay) return;
    const ref = "RES-" + Math.floor(1000 + Math.random() * 900);
    const res: Reservation = { ref, ...form };
    addReservation(res);
    setConfirmed(res);
  }

  if (confirmed) {
    const msg = encodeURIComponent(`Hi Doughed! I'd like to confirm a table for ${confirmed.party} on ${confirmed.date} at ${confirmed.time}.`);
    return (
      <div className="max-w-md mx-auto px-5 py-28 text-center">
        <div className="text-5xl mb-4">🌿</div>
        <h1 className="font-serif-i text-4xl text-fg">Reservation Received</h1>
        <p className="text-muted mt-2">
          Reference <span className="tabnum text-accent">#{confirmed.ref}</span>
        </p>
        <p className="text-muted text-sm mt-1">
          {confirmed.date} at {confirmed.time} · {confirmed.party} guests
        </p>
        <a href={`https://wa.me/27793469147?text=${msg}`} target="_blank" rel="noreferrer" className="inline-block mt-6">
          <GhostButton>Confirm via WhatsApp instead →</GhostButton>
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-16">
      <div className="text-center mb-8">
        <div className="label text-accent">Reserve a Table</div>
        <h1 className="font-serif-i text-4xl text-fg mt-2">Booking Is Essential</h1>
        <p className="text-muted text-sm mt-2">We only seat 45, between the dining room and the garden.</p>
      </div>
      <form onSubmit={submit} className="bg-surface border border-borderc rounded-md p-6 grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label text-muted block mb-1">Date</label>
            <input required type="date" min={today} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            {closedDay && <div className="text-ember text-xs mt-1">We're closed on {dayName}s — please pick another date</div>}
          </div>
          <div>
            <label className="label text-muted block mb-1">Time</label>
            <select required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm">
              <option value="">Select</option>
              {["12:00", "12:30", "13:00", "18:00", "18:30", "19:00", "19:30", "20:00"].map((t) => {
                const full = t === "19:00" || t === "19:30";
                return (
                  <option key={t} value={t}>
                    {t} {full ? "— Almost full" : ""}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
        <div>
          <label className="label text-muted block mb-1">Party Size</label>
          <input type="number" min={1} max={12} value={form.party} onChange={(e) => setForm({ ...form, party: Number(e.target.value) })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
          {form.party > 12 && <div className="text-ember text-xs mt-1">12+ — please WhatsApp us directly at +27 79 346 9147</div>}
        </div>
        <div>
          <label className="label text-muted block mb-1">Occasion (optional)</label>
          <input value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} placeholder="Birthday, anniversary..." className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
        </div>
        <GoldButton type="submit" disabled={closedDay} className="w-full mt-2">
          Reserve Table →
        </GoldButton>
      </form>
    </div>
  );
}
