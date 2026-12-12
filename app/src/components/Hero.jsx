import Icon from "./Icon.jsx";
import { tk } from "../config.js";

export default function Hero({ plans, groups }) {
  const ex = plans.find(p => p.id === "claude") || plans[0];
  const svc = groups.filter(g => plans.some(p => p.cat === g.cat)).length;
  const min = Math.min(...plans.map(p => p.price));
  return (
    <>
      <section className="hero" id="top"><div className="wrap hero-grid">
        <div className="hero-l">
          <h1>Premium AI Subscriptions at the <span>Best Price</span></h1>
          <p className="lead">Get <b className="hb" style={{ "--b": "#10A37F" }}>ChatGPT</b>, <b className="hb" style={{ "--b": "#D97757" }}>Claude</b>, <b className="hb" style={{ "--b": "#7C5CFF" }}>Gemini</b>, <b className="hb" style={{ "--b": "#334155" }}>Grok</b>, <b className="hb" style={{ "--b": "#FF0033" }}>YouTube Premium</b> and creator tools activated on your own email, with <b className="hl-ok">full warranty</b> and fast ordering on <b className="hl-ok">WhatsApp</b>.</p>
          <div className="cta">
            <a className="btn btn-pri btn-lg" href="#plans">View Plans</a>
            <a className="btn btn-ok-soft btn-lg" href="#order">Order Now <Icon n="arrow" /></a>
          </div>
        </div>
        <div className="bento" aria-label="Example order">
          <div className="confirm">
            <div className="confirm-top">
              <div className="confirm-who"><span className="dot-ok"><Icon n="check" /></span><div><b>Order Confirmed</b><small>{ex.name} {ex.tag} · {ex.dur || "1 month"}</small></div></div>
              <span className="chip chip-ok">Activated</span>
            </div>
            <div className="confirm-row"><span>Paid via bKash</span><strong className="tnum">{tk(ex.price)}</strong></div>
          </div>
          <ul className="pillars" id="why">
            <li className="pillar"><Icon n="shield" style={{ color: "var(--pri)" }} /><div><b>Full Warranty</b><small>Fixed or replaced during your plan</small></div></li>
            <li className="pillar"><Icon n="mail" style={{ color: "var(--sec)" }} /><div><b>Personal Email Activation</b><small>Your own account and history</small></div></li>
            <li className="pillar"><Icon n="bolt" style={{ color: "var(--ok)" }} /><div><b>Fast Activation</b><small>Order and support on WhatsApp</small></div></li>
          </ul>
        </div>
      </div></section>
      <section aria-label="At a glance"><div className="wrap stats">
        <div className="stat"><b className="tnum">{svc} services</b><span>ChatGPT, Claude, Gemini and more</span></div>
        <div className="stat"><b className="tnum">{plans.length} packs</b><span>Starting from {tk(min)}</span></div>
        <div className="stat"><b className="p">Full warranty</b><span>On every plan we sell</span></div>
      </div></section>
    </>
  );
}
