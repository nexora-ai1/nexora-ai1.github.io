import Logo from "./Logo.jsx";
import { WA_LINK, FB_LINK } from "../config.js";
import { waSvg, fbSvg } from "../svg.js";

export default function Footer({ openTerms }) {
  return (
    <footer className="foot" id="contact"><div className="wrap">
      <div className="fgrid">
        <div className="fcol"><Logo /><p>Premium AI subscriptions in Bangladesh. Activated on your own email, with full warranty.</p></div>
        <div className="fcol"><h4>Quick links</h4><a href="#plans">Plans</a><a href="#order">How to buy</a><a href="#faq">FAQ</a><a href="#order">Order now</a><a href="#terms" onClick={e => { e.preventDefault(); openTerms(); }}>Terms &amp; Refund</a></div>
        <div className="fcol"><h4>Contact</h4><a className="fsoc" href={WA_LINK} target="_blank" rel="noopener"><span className="sico wa" dangerouslySetInnerHTML={{ __html: waSvg }} />01995898170</a><a className="fsoc" href={FB_LINK} target="_blank" rel="noopener"><span className="sico fb" dangerouslySetInnerHTML={{ __html: fbSvg }} />Nexora AI</a></div>
        <div className="fcol"><h4>We accept</h4><div className="fpay">{[["primebank.png?v=1", "Prime Bank"], ["bkash.png?v=2", "bKash"], ["nagad.png?v=2", "Nagad"], ["rocket.png?v=2", "Rocket"], ["upay.png?v=2", "Upay"]].map(([img, l]) => <span key={l} title={l}><img src={"img/" + img} alt={l} loading="lazy" /></span>)}</div></div>
      </div>
      <div className="fbot"><span>© 2026 Nexora AI. All rights reserved.</span><span>Nexora AI is an independent reseller and is not affiliated with the AI companies whose plans we sell.</span></div>
    </div>
    <div className="wordmark" aria-hidden="true">Nexora AI</div></footer>
  );
}
