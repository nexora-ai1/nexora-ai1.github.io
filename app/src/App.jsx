import { useCallback, useEffect, useRef, useState } from "react";
import { plans as allPlans } from "./data/plans.js";
import { track, WA_LINK, FB_LINK } from "./config.js";
import { waSvg, fbSvg } from "./svg.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import PlansSection from "./components/PlansSection.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import TermsDialog from "./components/TermsDialog.jsx";
import Effects from "./components/Effects.jsx";

// Services in "Our plans" (plans pick their service with "cat" in data/plans.js).
// kind: "ai" or "media" for the filter tabs; color: brand color for the card and its packs popup.
const GROUPS = [
  { id: "chatgpt", color: "#10A37F", cat: "chatgpt", kind: "ai", title: "ChatGPT", short: "Plus ও Go প্ল্যান", sub: "1 মাসের প্ল্যান" },
  { id: "claude", color: "#D97757", cat: "claude", kind: "ai", title: "Claude", short: "Pro, Max ও 1 বছরের প্ল্যান", sub: "1 মাস ও 1 বছরের প্ল্যান" },
  { id: "gemini", color: "#7C5CFF", cat: "gemini", kind: "ai", title: "Google Gemini", short: "Gemini Plus + 400 GB storage", sub: "Family Plan · 8 December 2027 পর্যন্ত" },
  { id: "grok", color: "#334155", cat: "grok", kind: "ai", title: "Grok AI", short: "Grok Plus + X Premium", sub: "1 মাসের প্ল্যান" },
  { id: "youtube", color: "#FF0033", cat: "youtube", kind: "media", title: "YouTube Premium", short: "বিজ্ঞাপন ছাড়া YouTube ও Music", sub: "1 মাসের প্ল্যান" },
  { id: "fliki", color: "#DB2777", cat: "fliki", kind: "media", title: "Fliki AI", short: "লেখা থেকে AI ভিডিও", sub: "1 মাসের প্ল্যান" },
  { id: "elevenlabs", color: "#1F2937", cat: "elevenlabs", kind: "media", title: "ElevenLabs", short: "AI ভয়েস ও ডাবিং", sub: "1 মাসের প্ল্যান" }
];

// plans with an "until" date disappear after that date
const plans = allPlans.filter(p => !p.until || new Date(p.until).getTime() >= Date.now());

export default function App() {
  const [planId, setPlanId] = useState("");
  const terms = useRef(null), faq = useRef(null);

  const order = useCallback(id => {
    setPlanId(id);
    const p = plans.find(x => x.id === id);
    if (p) track("select_item", "AddToCart", { content_name: `${p.name} ${p.tag}`, value: p.price, currency: "BDT" });
  }, []);

  const openTerms = useCallback(() => { const d = terms.current; if (d && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", ""); }, []);
  const closeTerms = useCallback(() => { const d = terms.current; if (d && d.open) d.close ? d.close() : d.removeAttribute("open"); }, []);
  const openFaq = useCallback(() => { const d = faq.current; if (d && !d.open) d.showModal ? d.showModal() : d.setAttribute("open", ""); }, []);
  const closeFaq = useCallback(() => { const d = faq.current; if (d && d.open) d.close ? d.close() : d.removeAttribute("open"); }, []);

  // #terms and #faq links (and those hashes in the URL) open their popups
  useEffect(() => {
    const open = h => h === "#terms" ? (openTerms(), true) : h === "#faq" ? (openFaq(), true) : false;
    const onClick = e => { const a = e.target.closest && e.target.closest('a[href="#faq"],a[href="#terms"]'); if (a && open(a.getAttribute("href"))) e.preventDefault(); };
    open(location.hash);
    const onHash = () => open(location.hash);
    addEventListener("hashchange", onHash); document.addEventListener("click", onClick);
    return () => { removeEventListener("hashchange", onHash); document.removeEventListener("click", onClick); };
  }, [openTerms, openFaq]);

  // sections fade in as they scroll into view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const vh = innerHeight;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el); el.classList.add("in");
      setTimeout(() => el.classList.remove("rv", "in"), 450 + parseFloat(el.style.getPropertyValue("--d") || 0) * 1000);
    }), { rootMargin: "0px 0px -8% 0px" });
    [".sec-h", ".step", ".fcol"].forEach(sel => document.querySelectorAll(sel).forEach(el => {
      if (el.getBoundingClientRect().top < vh) return;
      const sib = [...el.parentElement.children].filter(x => x.matches(sel)).indexOf(el);
      el.style.setProperty("--d", (Math.min(sib, 3) * 0.05).toFixed(2) + "s");
      el.classList.add("rv"); io.observe(el);
    }));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Effects />
      <Header />
      <main>
        <Hero plans={plans} groups={GROUPS} />
        <PlansSection groups={GROUPS} plans={plans} onOrder={order} />
        <OrderForm planId={planId} setPlanId={setPlanId} openTerms={openTerms} plans={plans} groups={GROUPS} />
      </main>
      <Footer openTerms={openTerms} />
      <TermsDialog ref={terms} close={closeTerms} />
      <Faq ref={faq} close={closeFaq} openTerms={openTerms} />
      <a className="fab fab-fb" href={FB_LINK} target="_blank" rel="noopener" aria-label="Facebook page" dangerouslySetInnerHTML={{ __html: fbSvg }} />
      <a className="fab fab-wa" href={WA_LINK} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" dangerouslySetInnerHTML={{ __html: waSvg }} />
    </>
  );
}
