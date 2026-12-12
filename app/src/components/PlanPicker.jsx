import { useEffect, useRef, useState } from "react";
import { tk } from "../config.js";
import { icons } from "../svg.js";
import Icon from "./Icon.jsx";

// Custom plan dropdown: plans grouped by service, with brand icon, color and price.
export default function PlanPicker({ plans, groups, value, onChange }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null), list = useRef(null);
  const sel = plans.find(p => p.id === value);
  const color = cat => (groups.find(g => g.cat === cat) || {}).color || "#9B2F00";

  useEffect(() => {
    if (!open) return;
    const out = e => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", out);
    const cur = list.current && (list.current.querySelector("[aria-selected=true]") || list.current.querySelector("[role=option]"));
    if (cur) { cur.scrollIntoView({ block: "nearest" }); cur.focus({ preventScroll: true }); }
    return () => document.removeEventListener("pointerdown", out);
  }, [open]);

  const pick = id => { onChange(id); setOpen(false); box.current.querySelector(".pp-btn").focus(); };
  const keys = e => {
    const opts = [...list.current.querySelectorAll("[role=option]")], i = opts.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); box.current.querySelector(".pp-btn").focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); (opts[i + 1] || opts[0]).focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (opts[i - 1] || opts[opts.length - 1]).focus(); }
  };

  return (
    <div className="pp" ref={box} style={sel ? { "--b": color(sel.cat) } : undefined}>
      <button type="button" id="plan" className={"pp-btn" + (sel ? " has" : "")} aria-haspopup="listbox" aria-expanded={open}
        onClick={() => setOpen(o => !o)} onKeyDown={e => { if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); } }}>
        {sel ? <>
          <span className={"pp-ico bico " + sel.icon} dangerouslySetInnerHTML={{ __html: icons[sel.icon] }} />
          <span className="pp-txt"><b>{sel.name} {sel.tag}</b><small>{sel.dur || "1 month"}</small></span>
          <span className="pp-price tnum">{tk(sel.price)}</span>
        </> : <span className="pp-ph">Choose a plan</span>}
        <span className="pp-chev" aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="pp-list" role="listbox" aria-label="Plans" ref={list} onKeyDown={keys}>
          {groups.map(g => {
            const items = plans.filter(p => p.cat === g.cat).sort((a, b) => a.price - b.price);
            if (!items.length) return null;
            return (
              <div className="pp-grp" key={g.id} style={{ "--b": g.color }}>
                <div className="pp-gh">{g.title}</div>
                {items.map(p => (
                  <div key={p.id} role="option" tabIndex={-1} aria-selected={p.id === value} className="pp-opt"
                    onClick={() => pick(p.id)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(p.id); } }}>
                    <span className={"pp-ico bico " + p.icon} dangerouslySetInnerHTML={{ __html: icons[p.icon] }} />
                    <span className="pp-txt"><b>{p.name} {p.tag}</b><small>{p.dur || "1 month"}{p.bankOnly ? " · Bank only" : ""}</small></span>
                    <span className="pp-price tnum">{tk(p.price)}</span>
                    {p.id === value && <span className="pp-tick"><Icon n="check" /></span>}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
