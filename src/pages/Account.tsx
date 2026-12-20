import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { GoldButton, GhostButton } from "../components/ui";

export default function Account() {
  const { user, signup, login, logout, orders, reservations, stamps } = useApp();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [justStamped, setJustStamped] = useState(false);

  useEffect(() => {
    setJustStamped(true);
    const t = setTimeout(() => setJustStamped(false), 900);
    return () => clearTimeout(t);
  }, [stamps]);

  function doSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid name and email");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    if (form.password !== form.confirm) return setError("Passwords don't match");
    signup(form.name, form.email);
  }
  function doLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.email === "demo@doughed.co.za") {
      signup("Demo Guest", "demo@doughed.co.za");
      return;
    }
    const ok = login(form.email);
    if (!ok) setError("No account found with that email — try Sign Up, or use demo@doughed.co.za");
  }

  if (!user) {
    return (
      <div className="max-w-sm mx-auto px-5 py-20">
        <div className="flex gap-2 mb-6">
          <button onClick={() => setMode("login")} className={`flex-1 label py-2 border-b-2 ${mode === "login" ? "border-accent text-accent" : "border-borderc text-muted"}`}>
            Log In
          </button>
          <button onClick={() => setMode("signup")} className={`flex-1 label py-2 border-b-2 ${mode === "signup" ? "border-accent text-accent" : "border-borderc text-muted"}`}>
            Sign Up
          </button>
        </div>
        {error && <div className="text-ember text-sm mb-3">{error}</div>}
        {mode === "login" ? (
          <form onSubmit={doLogin} className="grid gap-3">
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            <input required type="password" placeholder="Password (any for demo)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            <GoldButton type="submit">Log In →</GoldButton>
            <p className="text-muted text-xs text-center">
              No account yet? Try <span className="text-accent">demo@doughed.co.za</span> with any password.
            </p>
          </form>
        ) : (
          <form onSubmit={doSignup} className="grid gap-3">
            <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            <input required type="password" placeholder="Confirm password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="bg-surfaceRaised border border-borderc rounded-sm p-2 text-sm" />
            <GoldButton type="submit">Create Account →</GoldButton>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <div className="label text-accent">Welcome back</div>
          <h1 className="font-serif-i text-4xl text-fg">{user.name}</h1>
        </div>
        <GhostButton onClick={logout}>Log Out</GhostButton>
      </div>

      <div className="mb-12">
        <h3 className="label text-accent mb-3">Dough Card — {stamps}/8</h3>
        <div className="flex gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm ${i < stamps ? `bg-ember/20 border-ember text-ember ${i === stamps - 1 && justStamped ? "stamp-glow" : ""}` : "border-borderc text-muted"}`}>
              {i < stamps ? "●" : ""}
            </div>
          ))}
        </div>
        <p className="text-muted text-sm mt-2">One stamp per pizza ordered online. Your 8th is on us.</p>
      </div>

      <div className="mb-12">
        <h3 className="label text-accent mb-3">Order History</h3>
        {orders.length === 0 ? (
          <p className="text-muted text-sm">No orders yet.</p>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="border border-borderc rounded-sm p-4 mb-2 flex justify-between items-center">
              <div>
                <div className="text-fg tabnum">#{o.id}</div>
                <div className="text-muted text-xs">
                  {o.items.length} items · {o.day} {o.time}
                </div>
              </div>
              <span className="tabnum text-accent">R{o.total}</span>
            </div>
          ))
        )}
      </div>

      <div>
        <h3 className="label text-accent mb-3">Saved Reservations</h3>
        {reservations.length === 0 ? (
          <p className="text-muted text-sm">No reservations yet.</p>
        ) : (
          reservations.map((r) => (
            <div key={r.ref} className="border border-borderc rounded-sm p-4 mb-2 flex justify-between items-center">
              <div>
                <div className="text-fg tabnum">#{r.ref}</div>
                <div className="text-muted text-xs">
                  {r.date} at {r.time} · {r.party} guests
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
