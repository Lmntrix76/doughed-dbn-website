import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HOURS, OPEN_DAYS } from "../data/content";
import { useApp } from "../context/AppContext";
import type { Order as OrderType } from "../context/AppContext";
import { GoldButton, GhostButton, DoughLoader } from "../components/ui";

export default function Order() {
  const { cart, updateQty, removeFromCart, user, placeOrder } = useApp();
  const navigate = useNavigate();
  const [day, setDay] = useState("Friday");
  const [time, setTime] = useState("");
  const [details, setDetails] = useState({ name: user?.name || "", phone: "", email: user?.email || "", notes: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", name: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState<OrderType | null>(null);
  const [statusIdx, setStatusIdx] = useState(0);

  const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const closedDay = !OPEN_DAYS[day];

  function luhnValid(num: string) {
    const digits = num.replace(/\s/g, "");
    if (!/^\d{13,19}$/.test(digits)) return false;
    let sum = 0,
      alt = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = parseInt(digits[i]);
      if (alt) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      alt = !alt;
    }
    return sum % 10 === 0;
  }
  function formatCard(v: string) {
    return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(v: string) {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  }

  function validateCheckout() {
    const e: Record<string, string> = {};
    if (!details.name) e.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(details.email)) e.email = "Enter a valid email";
    if (!details.phone) e.phone = "Phone is required";
    if (!time) e.time = "Choose a pickup time";
    if (!luhnValid(card.number)) e.card = "That card number doesn't look right";
    if (!/^\d{2}\/\d{2}$/.test(card.expiry)) e.expiry = "MM/YY";
    if (!/^\d{3,4}$/.test(card.cvc)) e.cvc = "3–4 digits";
    if (!card.name) e.cardName = "Name on card required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function pay() {
    if (!validateCheckout()) return;
    setProcessing(true);
    setTimeout(() => {
      const order: OrderType = {
        id: "DGH-" + Math.floor(2000 + Math.random() * 900),
        items: cart.map((i) => ({ ...i })),
        total,
        time,
        day,
        placedAt: new Date().toLocaleTimeString(),
      };
      placeOrder(order);
      setConfirmed(order);
      setProcessing(false);
    }, 1500);
  }

  useEffect(() => {
    if (!confirmed) return;
    setStatusIdx(0);
    const t1 = setTimeout(() => setStatusIdx(1), 6000);
    const t2 = setTimeout(() => setStatusIdx(2), 16000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [confirmed]);

  if (confirmed) {
    const stages = ["Queued", "In the Oven", "Ready for Collection"];
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <div className="text-5xl mb-4">🍕</div>
        <h1 className="font-serif-i text-4xl text-fg">Order Confirmed</h1>
        <p className="text-muted mt-2">
          Order <span className="tabnum text-accent">#{confirmed.id}</span> · Pickup {confirmed.day} {confirmed.time}
        </p>
        <div className="mt-10 bg-surface border border-borderc rounded-md p-6">
          <div className="flex justify-between">
            {stages.map((s, i) => (
              <div key={s} className="flex-1 text-center">
                <div className={`w-9 h-9 mx-auto rounded-full flex items-center justify-center border-2 ${i <= statusIdx ? "border-ember bg-ember/20 text-ember" : "border-borderc text-muted"}`}>{i <= statusIdx ? "●" : ""}</div>
                <div className={`label mt-2 ${i <= statusIdx ? "text-ember" : "text-muted"}`}>{s}</div>
              </div>
            ))}
          </div>
        </div>
        <GhostButton
          className="mt-8"
          onClick={() => {
            setConfirmed(null);
            navigate("/account");
          }}
        >
          View in Order History →
        </GhostButton>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-5 py-32 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-surface border border-borderc flex items-center justify-center text-3xl mb-4">🥖</div>
        <h2 className="font-serif-i text-3xl text-fg">Nothing in your order yet</h2>
        <p className="text-muted mt-2">Fresh dough is waiting.</p>
        <GoldButton className="mt-6" onClick={() => navigate("/menu")}>
          Browse the Menu →
        </GoldButton>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-16">
      <h1 className="font-serif-i text-4xl text-fg mb-8 text-center">Order Online</h1>

      <div className="bg-surface border border-borderc rounded-md p-5 mb-6">
        <h3 className="label text-accent mb-4">Your Order</h3>
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-3 py-2 border-b border-borderc last:border-0">
            <img src={item.img} className="w-12 h-12 rounded object-cover" alt={item.name} />
            <div className="flex-1">
              <div className="text-fg text-sm">{item.name}</div>
              <div className="text-muted text-xs tabnum">R{item.price} each</div>
            </div>
            <div className="flex items-center border border-borderc rounded">
              <button className="px-2" onClick={() => updateQty(item.id, item.qty - 1)}>–</button>
              <span className="px-2 tabnum text-sm">{item.qty}</span>
              <button className="px-2" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>
            <span className="tabnum text-accent text-sm w-14 text-right">R{item.price * item.qty}</span>
            <button onClick={() => removeFromCart(item.id)} className="text-muted hover:text-ember">✕</button>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-borderc rounded-md p-5 mb-6">
        <h3 className="label text-accent mb-3">Fulfilment</h3>
        <div className="flex gap-3">
          <div className="flex-1 border border-accent bg-accent/10 text-accent rounded-sm p-3 text-sm text-center">Collection</div>
          <div title="Doughed doesn't currently offer delivery" className="flex-1 border border-borderc text-muted rounded-sm p-3 text-sm text-center opacity-50 cursor-not-allowed">
            Delivery — Coming soon
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          <div>
            <label className="label text-muted block mb-1">Day</label>
            <select
              value={day}
              onChange={(e) => {
                setDay(e.target.value);
                setTime("");
              }}
              className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm"
            >
              {HOURS.map((h) => (
                <option key={h.d} value={h.d}>
                  {h.d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label text-muted block mb-1">Pickup Time</label>
            {closedDay ? (
              <div className="text-ember text-sm p-2 border border-ember/30 rounded-sm bg-ember/5">We're closed {day}s — see you soon!</div>
            ) : (
              <select value={time} onChange={(e) => setTime(e.target.value)} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm">
                <option value="">Select a time</option>
                {OPEN_DAYS[day].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            )}
            {errors.time && <div className="text-ember text-xs mt-1">{errors.time}</div>}
          </div>
        </div>
      </div>

      <div className="bg-surface border border-borderc rounded-md p-5 mb-6 grid sm:grid-cols-2 gap-3">
        <h3 className="label text-accent col-span-2 mb-1">Your Details</h3>
        <div>
          <input placeholder="Full name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
          {errors.name && <div className="text-ember text-xs mt-1">{errors.name}</div>}
        </div>
        <div>
          <input placeholder="Phone" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
          {errors.phone && <div className="text-ember text-xs mt-1">{errors.phone}</div>}
        </div>
        <div className="sm:col-span-2">
          <input placeholder="Email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
          {errors.email && <div className="text-ember text-xs mt-1">{errors.email}</div>}
        </div>
        <textarea placeholder="Order notes — allergies, gluten-free requests..." value={details.notes} onChange={(e) => setDetails({ ...details, notes: e.target.value })} className="sm:col-span-2 w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" rows={2} />
      </div>

      <div className="bg-surface border border-borderc rounded-md p-5 mb-6">
        <h3 className="label text-accent mb-3">Payment (mock checkout — no real charge)</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <input placeholder="Card number" value={card.number} onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm tabnum" />
            {errors.card && <div className="text-ember text-xs mt-1">{errors.card}</div>}
          </div>
          <div>
            <input placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm tabnum" />
            {errors.expiry && <div className="text-ember text-xs mt-1">{errors.expiry}</div>}
          </div>
          <div>
            <input placeholder="CVC" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm tabnum" />
            {errors.cvc && <div className="text-ember text-xs mt-1">{errors.cvc}</div>}
          </div>
          <div className="sm:col-span-2">
            <input placeholder="Name on card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className="w-full bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            {errors.cardName && <div className="text-ember text-xs mt-1">{errors.cardName}</div>}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center text-lg mb-6">
        <span className="text-muted">Total</span>
        <span className="tabnum text-accent font-medium">R{total}</span>
      </div>

      <GoldButton className="w-full flex items-center justify-center gap-2" onClick={pay} disabled={processing || closedDay}>
        {processing ? (
          <>
            <DoughLoader small /> Processing…
          </>
        ) : (
          `Pay R${total} →`
        )}
      </GoldButton>
    </div>
  );
}
