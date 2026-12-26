import Icon from "./Icon.jsx";
import { tk } from "../config.js";
import { icons } from "../svg.js";

// Colored panels under the headline; a click opens that service's packs popup.
const PANELS = [
  { id: "chatgpt", icon: "gpt", c: "#0B6B53", kicker: "AI assistant", title: "ChatGPT", art: <><span className="bub">Write my essay intro</span><span className="lines"><i /><i /><i /></span><span className="bub">Make it shorter</span><span className="lines"><i /><i /><i /></span></> },
  { id: "claude", icon: "claude", c: "#C2512B", kicker: "Writing & code", title: "Claude", art: <><span className="bub">Fix this function</span><span className="lines code"><i /><i /><i /></span><span className="lines"><i /><i /><i /></span><span className="lines code"><i /><i /><i /></span></> },
  { id: "elevenlabs", icon: "eleven", c: "#5B2BC4", kicker: "AI voice", title: "ElevenLabs", art: <><span className="wave">{Array.from({ length: 17 }, (_, i) => <i key={i} style={{ "--i": (i * 5) % 9 }} />)}</span><span className="bar"><i /></span><span className="lines"><i /><i /><i /></span><span className="lines"><i /><i /><i /></span></> },
  { id: "youtube", icon: "youtube", c: "#D3122F", kicker: "No ads", title: "YouTube", art: <><span className="vid" /><span className="bar"><i /></span><span className="lines"><i /><i /><i /></span><span className="lines"><i /><i /><i /></span></> }
];
const openPacks = id => { const d = document.getElementById("packs-" + id); if (d && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", ""); };

export default function Hero({ plans, groups }) {
  const svc = groups.filter(g => plans.some(p => p.cat === g.cat)).length;
  const min = Math.min(...plans.map(p => p.price));
  return (
    <>
      <section className="hero" id="top"><div className="wrap">
        <div className="hero-l">
          <h1>Premium AI Subscriptions at the <span>Best Price</span></h1>
          <p className="lead">Get <b className="hb" style={{ "--b": "#10A37F" }}>ChatGPT</b>, <b className="hb" style={{ "--b": "#D97757" }}>Claude</b>, <b className="hb" style={{ "--b": "#334155" }}>Grok</b>, <b className="hb" style={{ "--b": "#FF0033" }}>YouTube Premium</b> and creator tools activated on your own email, with <b className="hl-ok">full warranty</b>.</p>
          <div className="cta">
            <a className="btn btn-pri btn-lg" href="#plans">View plans <Icon n="arrow" /></a>
            <a className="btn btn-sec btn-lg" href="#order">Order now</a>
          </div>
        </div>
        <div className="panels">
          {PANELS.filter(x => plans.some(p => p.cat === x.id)).map(x => (
            <button type="button" className="panel" key={x.id} style={{ "--c": x.c }} aria-haspopup="dialog" aria-label={"See " + x.title + " packs"} onClick={() => openPacks(x.id)}>
              <small>{x.kicker}</small><b>{x.title}</b>
              <span className="phone" aria-hidden="true"><span className="ph-h"><span className={"bico " + x.icon} dangerouslySetInnerHTML={{ __html: icons[x.icon] }} />{x.title}</span>{x.art}</span>
            </button>
          ))}
        </div>
      </div></section>
      <section className="sec grey" id="why" style={{ paddingTop: 0, paddingBottom: 0 }}><div className="wrap">
        <div className="sec-h"><h2>Simple to buy, <span className="tail">covered by full warranty</span></h2></div>
        <div className="stats">
          <div className="stat"><Icon n="grid" /><b className="tnum">{svc} services</b><span>ChatGPT, Claude, Grok and more</span></div>
          <div className="stat"><Icon n="tag" /><b className="tnum">{plans.length} packs</b><span>Starting from {tk(min)}</span></div>
          <div className="stat"><Icon n="mail" /><b>Your email</b><span>Activated on your own account</span></div>
          <div className="stat"><Icon n="shield" /><b>Full warranty</b><span>On every plan we sell</span></div>
        </div>
      </div></section>
    </>
  );
}
