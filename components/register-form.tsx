"use client";
import { useState } from "react";

export function RegisterForm({ signedIn, initialName }: { signedIn: boolean; initialName?: string | null }) {
  const [name, setName] = useState(initialName || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function checkout(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ attendeeName: name }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Something went wrong."); setLoading(false); return; }
    window.location.assign(data.url);
  }
  if (!signedIn) return <div className="notice"><strong>Sign in to reserve your spot.</strong><span>Your identity is securely handled by Google or GitHub.</span></div>;
  return <form onSubmit={checkout} className="registration-form"><label htmlFor="name">Your full name</label><input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" required minLength={2} /><button className="button primary" disabled={loading}>{loading ? "Opening secure checkout…" : "Continue to payment"}</button>{error && <p className="error" role="alert">{error}</p>}<p className="fineprint">Secure payments are processed by Stripe. Test mode is enabled.</p></form>;
}
