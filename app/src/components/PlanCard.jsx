import { icons } from "../svg.js";
import { tk } from "../config.js";
import Icon from "./Icon.jsx";

export default function PlanCard({ p, onOrder }) {
  const badge = p.pop ? "Most Popular" : p.badge;
  return (
    <article className={"plan" + (p.pop ? " pop" : "")}>
      {badge && <span className="chip chip-pri badge">{badge}</span>}
      <div className="plan-hd"><span className={"bico " + p.icon} dangerouslySetInnerHTML={{ __html: icons[p.icon] }} /><div><h3>{p.name}</h3><span className="chip chip-mid">{p.tag}</span></div></div>
      <div className="price"><b className="tnum">{tk(p.price)}</b><small>{p.vtext || (p.dur || "1 month") + " validity"}</small></div>
      <p className="best"><b>Best for:</b> {p.best}</p>
      <ul className="feats">{p.f.map(x => <li key={x}><Icon n="check" /><span>{x}</span></li>)}</ul>
      {p.bankOnly && <p className="note"><img src="img/primebank.png?v=1" alt="" />Bank payment only</p>}
      <a className={"btn " + (p.pop ? "btn-pri" : "btn-sec")} href="#order" onClick={() => onOrder(p.id)} aria-label={`Order ${p.name} ${p.tag}`}>Order now <Icon n="arrow" /></a>
    </article>
  );
}
