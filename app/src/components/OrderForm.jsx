import { useEffect, useRef, useState } from "react";
import { WA, PAY, BANK, ORDERS_URL, tk, track } from "../config.js";
import Icon from "./Icon.jsx";
import PlanPicker from "./PlanPicker.jsx";

const METHODS = [["Bank transfer", "primebank.png?v=1", "Bank"], ["bKash", "bkash.png?v=2", "bKash"], ["Nagad", "nagad.png?v=2", "Nagad"], ["Rocket", "rocket.png?v=2", "Rocket"], ["Upay", "upay.png?v=2", "Upay"]];

function CopyBtn({ value }) {
  const [label, setLabel] = useState("Copy");
  const copy = () => navigator.clipboard.writeText(value).then(() => { setLabel("Copied"); setTimeout(() => setLabel("Copy"), 1500); }).catch(() => setLabel("Copy failed"));
  return <button type="button" className="copy" data-copy={value} onClick={copy}>{label}</button>;
}

const flash = id => setTimeout(() => { const t = document.getElementById(id); if (!t) return; t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 1200); }, 350);

export default function OrderForm({ planId, setPlanId, openTerms, plans, groups }) {
  const [method, setMethod] = useState("Bank transfer");
  const [f, setF] = useState({ name: "", email: "", sender: "", trx: "" });
  const [err, setErr] = useState("");
  const [cur, setCur] = useState(1);   // highlighted step tab
  const [ready, setReady] = useState(null);   // { text, link } after a valid order
  const totalRef = useRef(null);
  const [shown, setShown] = useState(null);   // animated total (number) while counting
  const lastPrice = useRef(0);

  const p = plans.find(x => x.id === planId);
  const sh = !!p && !!p.shared;
  const bo = !!p && !!p.bankOnly;
  const mth = bo ? "Bank transfer" : method;
  const isB = mth === "Bank transfer";
  const total = p ? tk(p.price) : "Choose a plan";
  const amt = p ? tk(p.price) : "the plan price";

  useEffect(() => { setErr(""); setReady(null); }, [planId, method]);
  useEffect(() => { const el = totalRef.current; if (!el) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }, [total]);
  useEffect(() => {
    if (!p) { lastPrice.current = 0; setShown(null); return; }
    const from = lastPrice.current, to = p.price; lastPrice.current = to;
    if (from === to) { setShown(null); return; }
    let raf; const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - k, 3); setShown(Math.round(from + (to - from) * e)); if (k < 1) raf = requestAnimationFrame(step); else setShown(null); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [planId]);

  const set = k => e => { setF({ ...f, [k]: e.target.value }); setReady(null); };

  const submit = e => {
    e.preventDefault();
    const name = f.name.trim(), email = f.email.trim();
    const sender = isB ? f.sender.replace(/[\s-]/g, "") : f.sender.replace(/[\s-]/g, "").replace(/^\+?88/, ""), trx = f.trx.trim().toUpperCase();
    const msg = !p ? "Please choose a plan first." : p.bankOnly && !isB ? "এই প্ল্যানে শুধু Bank transfer এ পেমেন্ট নেওয়া হয়।" : !name ? "Please write your name." : !sh && !/^\S+@\S+\.\S+$/.test(email) ? "Please write a valid email address."
      : isB && !/^\d{6,20}$/.test(sender) ? "যে Account থেকে টাকা পাঠিয়েছেন সেই Account নাম্বার লিখুন (শুধু সংখ্যা)।"
      : mth === "Rocket" && !/^01[3-9]\d{8,9}$/.test(sender) ? "Rocket নাম্বার 11 বা 12 সংখ্যার হতে হবে (01 দিয়ে শুরু)।"
      : !isB && mth !== "Rocket" && !/^01[3-9]\d{8}$/.test(sender) ? "নাম্বার 11 সংখ্যার হতে হবে (01XXXXXXXXX)।"
      : !/^[A-Z0-9\-\/]{4,30}$/.test(trx) ? "সঠিক Transaction ID লিখুন (শুধু অক্ষর ও সংখ্যা)।" : "";
    setErr(msg);
    if (msg) return;
    const text = `Hello Nexora AI, I want to order:\nPlan: ${p.name} ${p.tag}\nDuration: ${p.dur || "1 month"}\nTotal: ${tk(p.price)}\nName: ${name}\n${sh ? "Login: please send me the shared account email & OTP" : "Email: " + email}\nPayment: ${isB ? "Bank transfer, Prime Bank A/C " + BANK.account : mth + " (" + PAY[mth] + ")"}\nSent from: ${sender}\nTrxID: ${trx}`;
    const link = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    setReady({ text, link });
    if (ORDERS_URL) {
      try {
        fetch(ORDERS_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ plan: `${p.name} ${p.tag}`, duration: p.dur || "1 month", total: tk(p.price), name, email: sh ? "(shared: send login)" : email, payment: mth, sender, trx }) }).catch(() => {});
      } catch (e) {}
    }
    track("generate_lead", "Lead", { content_name: `${p.name} ${p.tag}`, value: p.price, currency: "BDT", payment_method: mth });
    // inside a preview frame WhatsApp cannot load, so there the customer uses the "Send order" button
    if (window.top === window) window.location.href = link;
  };

  return (
    <section className="sec dark" id="order"><div className="wrap">
      <div className="sec-h">
        <div><h2>Order your plan <span className="tail">in three quick steps</span></h2><p>Your order is sent straight to us on WhatsApp.</p></div>
        <div className="tabs" aria-label="Steps">
          <a className="tab stab" href="#step1" aria-current={cur === 1 ? "step" : undefined} onClick={() => { setCur(1); flash("step1"); }} style={{ textDecoration: "none" }}>1 · Plan</a>
          <a className="tab stab" href="#step2" aria-current={cur === 2 ? "step" : undefined} onClick={() => { setCur(2); flash("step2"); }} style={{ textDecoration: "none" }}>2 · Payment</a>
          <a className="tab stab" href="#step3" aria-current={cur === 3 ? "step" : undefined} onClick={() => { setCur(3); flash("step3"); }} style={{ textDecoration: "none" }}>3 · Confirm</a>
        </div>
      </div>
      <form id="f" className="order" noValidate onSubmit={submit}>
        <div className="step" id="step1" onFocus={() => setCur(1)}>
          <div className="step-h"><h3><span className="num">1</span>Plan &amp; your details</h3></div>
          <div className="field"><span id="plan-l">Plan</span><PlanPicker plans={plans} groups={groups} value={planId} onChange={setPlanId} /></div>
          <div className="dur"><span>Duration</span><b id="dur">{p ? (p.dur || "1 month") : "1 month or more"}</b></div>
          <label className="field">Your name<input id="name" autoComplete="name" placeholder="e.g. Rahim Uddin" value={f.name} onChange={set("name")} /></label>
          <label className="field" id="emailBox" hidden={sh}>Email to activate on<input id="email" type="email" autoComplete="email" placeholder="you@gmail.com" value={f.email} onChange={set("email")} /></label>
        </div>
        <div className="step" id="step2" onFocus={() => setCur(2)}>
          <div className="step-h"><h3><span className="num">2</span>Payment</h3>{bo && <span className="chip chip-pri">Bank only</span>}</div>
          <div className="pays" id="chips" role="group" aria-label="Payment method">
            {METHODS.map(([v, img, l]) => <button key={v} type="button" className="pay" data-m={v} aria-pressed={mth === v} disabled={bo && v !== "Bank transfer"} onClick={() => setMethod(v)}><img src={"img/" + img} alt="" />{l}{v === "Bank transfer" && <em>Best</em>}</button>)}
          </div>
          {bo && <p className="bnote bn">এই প্ল্যানে শুধু Bank transfer এ পেমেন্ট নেওয়া হয়।</p>}
          <div className="paybox fade-in" id="paybox" key={mth} data-m={mth}>
            {isB ? <>
              <div className="paybox-h"><img src="img/primebank.png?v=1" alt="" /><div><b>{BANK.name}</b><small>Bank transfer · send {amt}</small></div></div>
              <div className="prow"><span>Account no.</span><div><strong className="tnum">{BANK.account}</strong><CopyBtn value={BANK.account} /></div></div>
              <div className="prow"><span>Account name</span><div><strong>{BANK.holder}</strong><CopyBtn value={BANK.holder} /></div></div>
              <div className="prow"><span>Branch</span><div><strong>{BANK.branch}</strong></div></div>
              <div className="prow"><span>Routing no.</span><div><strong className="tnum">{BANK.routing}</strong><CopyBtn value={BANK.routing} /></div></div>
            </> : <>
              <div className="paybox-h"><img src={`img/${mth.toLowerCase()}.png?v=2`} alt="" /><b>{mth}</b><span className="sm-pill">Send Money</span></div>
              <div className="prow"><span>{mth} number</span><div><strong className="tnum" style={{ fontSize: 18 }}>{PAY[mth]}</strong><CopyBtn value={PAY[mth]} /></div></div>
            </>}
          </div>
          <div className="total"><span>Total to pay</span><b id="total" ref={totalRef} className={"tnum" + (p ? "" : " none")}>{shown !== null ? tk(shown) : total}</b></div>
        </div>
        <div className="step" id="step3" onFocus={() => setCur(3)}>
          <div className="step-h"><h3><span className="num">3</span>Confirm your payment</h3></div>
          <label className="field"><span id="senderL">{isB ? "Sender bank account number" : "Sender wallet number"}</span><input id="sender" inputMode="numeric" autoComplete="off" maxLength={24} value={f.sender} onChange={set("sender")}
            placeholder={isB ? "Your bank account number" : mth === "Rocket" ? "11 or 12 digit Rocket number" : "11 digit number, 01XXXXXXXXX"} /></label>
          <label className="field"><span id="trxL">{isB ? "Transaction / Reference ID" : "Transaction ID (TrxID)"}</span><input id="trx" autoComplete="off" autoCapitalize="characters" placeholder="e.g. 9BX7K2M4QP" maxLength={24} value={f.trx} onChange={set("trx")} style={{ textTransform: "uppercase" }} /></label>
          <p className="err bn" id="err" hidden={!err}>{err}</p>
          <p className="agree">By placing this order you agree to our <a href="#terms" onClick={e => { e.preventDefault(); openTerms(); }}>Terms &amp; Refund Policy</a>.</p>
          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
            <button className="btn btn-ok btn-lg btn-block" type="submit"><Icon n="check" />Confirm order</button>
            <div className="ready" id="ready" hidden={!ready}>
              <p className="bn"><b>✓ আপনার অর্ডার তৈরি!</b> WhatsApp খুলছে, সেখানে শুধু Send চাপুন। না খুললে নিচের বাটনে চাপ দিন।</p>
              <p className="msg" id="msg">{ready && ready.text}</p>
              <a className="btn btn-wa btn-block" id="walink" href={ready ? ready.link : "#"} target="_blank" rel="noopener">Send order on WhatsApp</a>
            </div>
          </div>
        </div>
      </form>
    </div></section>
  );
}
