import { useRef, useState } from "react";
import PlanCard from "./PlanCard.jsx";
import Icon from "./Icon.jsx";
import { icons } from "../svg.js";
import { tk } from "../config.js";

const FILTERS = [["all", "All"], ["ai", "AI Assistants"], ["media", "Video & Voice"]];

// Service catalog: a card per service; clicking opens a popup with all of its packs (cheapest first).
// The popups are part of the page HTML, so Google and link previews see every price.
export default function PlansSection({ groups, plans, onOrder }) {
  const refs = useRef({});
  const [filter, setFilter] = useState("all");
  const show = id => { const d = refs.current[id]; if (d && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", ""); };
  const hide = id => { const d = refs.current[id]; if (d && d.open) d.close ? d.close() : d.removeAttribute("open"); };

  const list = groups.map(g => ({ ...g, items: plans.filter(p => p.cat === g.cat).sort((a, b) => a.price - b.price) })).filter(g => g.items.length);
  const count = k => k === "all" ? list.length : list.filter(g => g.kind === k).length;

  return (
    <section className="sec grey" id="plans"><div className="wrap">
      <div className="sec-h">
        <div><h2>Our plans. <span className="tail">Pick a service to see its packs</span></h2><p>Every plan includes full warranty.</p></div>
        <div className="tabs" role="tablist" aria-label="Filter services">
          {FILTERS.map(([k, l]) => <button key={k} type="button" role="tab" className="tab ftab" data-f={k} aria-selected={filter === k} onClick={() => setFilter(k)}>{l} ({count(k)})</button>)}
        </div>
      </div>
      <div className="svcs">
        {list.map(g => {
          const lead = g.items.find(p => p.pop) || g.items[g.items.length - 1], from = Math.min(...g.items.map(p => p.price));
          return (
            <button type="button" key={g.id} className="svc" style={{ "--b": g.color }} hidden={filter !== "all" && g.kind !== filter} onClick={() => show(g.id)} aria-haspopup="dialog">
              <span className="svc-art"><span className={"bico " + lead.icon} dangerouslySetInnerHTML={{ __html: icons[lead.icon] }} /><span className="chip">{g.items.length} {g.items.length > 1 ? "packs" : "pack"}</span></span>
              <span className="svc-in">
                <span className="svc-row">
                  <span><span className="svc-t">{g.title}</span><span className="svc-s bn">{g.short}</span></span>
                  <span className="from">from <b className="tnum">{tk(from)}</b></span>
                </span>
                <span className="btn btn-sec">View packs <Icon n="arrow" /></span>
              </span>
            </button>
          );
        })}
      </div>
      {list.map(g => (
        <dialog key={g.id} className="dlg brand" style={{ "--b": g.color }} id={"packs-" + g.id} aria-labelledby={"pt-" + g.id} ref={el => { refs.current[g.id] = el; }}
          onClick={e => { if (e.target === e.currentTarget) hide(g.id); }}>
          <div className="dlg-h"><h3 id={"pt-" + g.id}>{g.title} <span className="bn">· {g.sub}</span></h3><button type="button" className="dlg-x" aria-label="Close" onClick={() => hide(g.id)}><Icon n="close" /></button></div>
          <div className="dlg-b">
            <div className={"packs n" + Math.min(g.items.length, 3)}>
              {g.items.map(p => <PlanCard key={p.id} p={p} onOrder={id => { hide(g.id); onOrder(id); }} />)}
            </div>
          </div>
        </dialog>
      ))}
    </div></section>
  );
}
