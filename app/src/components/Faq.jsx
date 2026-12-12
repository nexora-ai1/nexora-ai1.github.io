import { forwardRef } from "react";
import Icon from "./Icon.jsx";

const FAQ = [
  ["কোন Email এ Active হবে?", "আপনার নিজের Personal Gmail/Email এ Active করে দেওয়া হবে, আলাদা account লাগবে না। Gemini Family Plan এ আপনার Gmail family group এ যোগ করা হয়।"],
  ["কোন কোন ভাবে Payment করা যায়?", "Prime Bank transfer, bKash, Nagad, Rocket ও Upay. Claude Max ও Claude Pro 1 Year শুধু Bank transfer এ নেওয়া হয়।"],
  ["Warranty কি?", "প্ল্যানের মেয়াদের মধ্যে কাজ না করলে আমরা ঠিক করে দেব অথবা রিপ্লেস করে দেব, কোনো অতিরিক্ত টাকা লাগবে না।"],
  ["কতক্ষণে Active হয়?", "Payment confirm হওয়ার পর সাধারণত কয়েক ঘণ্টার মধ্যে Active করে দেওয়া হয়।"],
  ["Payment করার পর কী করতে হবে?", "Order form এ Transaction ID দিয়ে \"Confirm order\" চাপুন। WhatsApp এ order চলে আসবে, আমরা payment verify করে activation শুরু করব।"],
  ["Refund পাওয়া যায়?", "Active করার আগে বাতিল করলে বা আমরা Active করতে না পারলে পুরো টাকা ফেরত দেওয়া হয়। Active হওয়ার পর Warranty অনুযায়ী ঠিক বা রিপ্লেস করা হয়।"]
];

// FAQ popup (opened from the footer / header "FAQ" links or #faq)
const Faq = forwardRef(function Faq({ close, openTerms }, ref) {
  return (
    <dialog className="dlg narrow" id="faq" aria-labelledby="faqT" ref={ref} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="dlg-h"><h3 id="faqT">Frequently asked questions</h3><button type="button" className="dlg-x" aria-label="Close" onClick={close}><Icon n="close" /></button></div>
      <div className="dlg-b">
        <div className="faqs one bn">
          {FAQ.map(([q, a], i) => <details key={q} open={i === 0 ? true : undefined}><summary>{q}<Icon n="more" /></summary><p>{a}</p></details>)}
        </div>
        <p className="faq-more">Full details: <a href="#terms" onClick={e => { e.preventDefault(); close(); openTerms(); }}>Terms &amp; refund policy</a></p>
      </div>
    </dialog>
  );
});

export default Faq;
