import Icon from "./Icon.jsx";
import { tk } from "../config.js";
import { icons } from "../svg.js";

export default function Hero({ plans, groups, onOrder }) {
  // one main plan per service: the "Most Popular" one, else the cheapest
  const rows = groups.map(g => { const it = plans.filter(p => p.cat === g.cat).sort((a, b) => a.price - b.price); return it.length ? { g, p: it.find(p => p.pop) || it[0] } : null; }).filter(Boolean);
  const svc = groups.filter(g => plans.some(p => p.cat === g.cat)).length;
  const min = Math.min(...plans.map(p => p.price));
  return (
    <>
      <section className="hero" id="top"><div className="wrap hero-grid">
        <div className="hero-l">
          <h1>Premium AI Subscriptions at the <span>Best Price</span></h1>
          <p className="lead">Get <b className="hb" style={{ "--b": "#10A37F" }}>ChatGPT</b>, <b className="hb" style={{ "--b": "#D97757" }}>Claude</b>, <b className="hb" style={{ "--b": "#7C5CFF" }}>Gemini</b>, <b className="hb" style={{ "--b": "#334155" }}>Grok</b>, <b className="hb" style={{ "--b": "#FF0033" }}>YouTube Premium</b> and creator tools activated on your own email, with <b className="hl-ok">full warranty</b>.</p>
          <div className="cta">
            <a className="btn btn-pri btn-lg" href="#plans">View Plans</a>
            <a className="btn btn-ok-soft btn-lg" href="#order">Order Now <Icon n="arrow" /></a>
          </div>
        </div>
        <div className="bento" aria-label="Price list">
          <div className="art" aria-hidden="true">
            <div className="art-win">
              <div className="art-bar"><i /><i /><i /><span>AI Workspace</span></div>
              <div className="art-body">
                <div className="art-ok"><Icon n="check" />Subscription active<b>PRO</b></div>
                <div className="art-msg me">Write my essay intro</div>
                <div className="art-msg ai"><span className="art-spark">✦</span><span className="art-lines"><i /><i /><i /></span></div>
              </div>
            </div>
            {["gpt", "claude", "gemini", "grok", "youtube", "eleven"].map((k, i) => <span key={k} className={"art-ico bico " + k + " a" + i} dangerouslySetInnerHTML={{ __html: icons[k] }} />)}
          </div>
          <div className="plist">
            <div className="plist-h"><b>Price list</b><span className="chip chip-ok"><span className="live" />Available now</span></div>
            {rows.map(({ g, p }) => (
              <a key={p.id} className="prow2" href="#order" style={{ "--b": g.color }} onClick={() => onOrder(p.id)} aria-label={`Order ${p.name} ${p.tag} for ${tk(p.price)}`}>
                <span className={"bico " + p.icon} dangerouslySetInnerHTML={{ __html: icons[p.icon] }} />
                <span className="prow2-t"><b>{p.name} {p.tag}</b><small>{p.dur || "1 month"}</small></span>
                <span className="prow2-p tnum">{tk(p.price)}</span>
                <span className="prow2-go"><Icon n="arrow" /></span>
              </a>
            ))}
          </div>
          <ul className="pills" id="why">
            <li><Icon n="shield" />Full warranty</li>
            <li><Icon n="mail" />Your own email</li>
            <li><Icon n="bolt" />Fast activation</li>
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
