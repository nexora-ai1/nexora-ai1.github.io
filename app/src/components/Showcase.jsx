import { useState } from "react";
import Icon from "./Icon.jsx";
import { tk } from "../config.js";

// "What each subscription unlocks": tabs built from the real plan data.
const TABS = [
  ["claude", "Claude Pro", "Coding & long documents"],
  ["gptplus", "ChatGPT Plus", "Research & everyday AI"],
  ["geminiplus", "Gemini Plus", "AI + 400 GB storage"],
  ["grok", "Grok AI", "Real-time X intelligence"],
  ["ytpremium", "YouTube", "Ad-free videos & music"]
];

export default function Showcase({ plans, onOrder }) {
  const tabs = TABS.filter(([id]) => plans.some(p => p.id === id));
  const [cur, setCur] = useState(tabs[0] && tabs[0][0]);
  const t = tabs.find(x => x[0] === cur) || tabs[0];
  if (!t) return null;
  const p = plans.find(x => x.id === t[0]);
  return (
    <section className="sec" id="features"><div className="wrap">
      <div className="sec-h">
        <div><h2>What you get</h2><p>See what each popular subscription unlocks before you order.</p></div>
        <div className="tabs" role="tablist" aria-label="Subscriptions">
          {tabs.map(([id, l]) => <button key={id} type="button" role="tab" className="tab" aria-selected={cur === id} onClick={() => setCur(id)}>{l}</button>)}
        </div>
      </div>
      <div className="show fade-in" key={p.id}>
        <div>
          <span className="show-k">{t[2]}</span>
          <h3>{p.name} {p.tag}</h3>
          <p>Best for: {p.best}</p>
          <ul className="feats">{p.f.map(x => <li key={x}><Icon n="check" /><span>{x}</span></li>)}</ul>
          <a className="btn btn-pri btn-lg" href="#order" onClick={() => onOrder(p.id)}>Order {p.name} {p.tag} — {tk(p.price)}</a>
        </div>
        <div className="sumbox">
          <div className="sumbox-h"><b>Plan summary</b><span className="chip chip-pri">{p.vtext || (p.dur || "1 month") + " validity"}</span></div>
          <div className="srow"><span>Price</span><b className="big tnum">{tk(p.price)}</b></div>
          <div className="srow"><span>Activation</span><b>On your own email</b></div>
          <div className="srow"><span>Payment</span><b>{p.bankOnly ? "Bank transfer only" : "Bank, bKash, Nagad, Rocket, Upay"}</b></div>
          <div className="srow"><span>Warranty</span><b>Full, for the whole plan</b></div>
          <div className="srow"><span>Order</span><b>Confirmed on WhatsApp</b></div>
        </div>
      </div>
    </div></section>
  );
}
