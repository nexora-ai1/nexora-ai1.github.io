import { forwardRef } from "react";
import Icon from "./Icon.jsx";

const FAQ = [
  ["কোন Email এ Active হবে?", "আপনার নিজের Personal Gmail/Email এ Active করে দেওয়া হবে, আলাদা account লাগবে না। শুধু ChatGPT Shared এ আমরা একটি shared account এর login দিই।"],
  ["কোন কোন ভাবে Payment করা যায়?", "Prime Bank transfer, bKash, Nagad, Rocket ও Upay. Claude Max ও Claude Pro 1 Year শুধু Bank transfer এ নেওয়া হয়।"],
  ["Warranty কি?", "প্ল্যানের মেয়াদের মধ্যে কাজ না করলে আমরা ঠিক করে দেব অথবা রিপ্লেস করে দেব, কোনো অতিরিক্ত টাকা লাগবে না।"],
  ["কতক্ষণে Active হয়?", "Payment confirm হওয়ার পর সাধারণত কয়েক ঘণ্টার মধ্যে Active করে দেওয়া হয়।"],
  ["Payment করার পর কী করতে হবে?", "Order form এ Transaction ID দিয়ে \"Confirm order\" চাপুন। WhatsApp এ order চলে আসবে, আমরা payment verify করে activation শুরু করব।"],
  ["Refund পাওয়া যায়?", "Active করার আগে বাতিল করলে বা আমরা Active করতে না পারলে পুরো টাকা ফেরত দেওয়া হয়। Active হওয়ার পর Warranty অনুযায়ী ঠিক বা রিপ্লেস করা হয়।"],
  ["Claude Code এ কত token পাওয়া যায়?", "Anthropic নির্দিষ্ট কোনো token সংখ্যা প্রকাশ করে না। একবারে সর্বোচ্চ 1M token context ব্যবহার করা যায় (model অনুযায়ী কম হতে পারে)। Pro তে প্রতি 5 ঘণ্টার একটি limit ও একটি weekly limit থাকে, Max এ দুটোই Pro এর 5 গুণ। Claude chat ও Claude Code একই limit থেকে খরচ হয়।"],
  ["ChatGPT Plus এ Codex এর limit কত?", "OpenAI নির্দিষ্ট কোনো token বা message সংখ্যা নিশ্চিত করে না। Plus এ ChatGPT ও Codex একই limit থেকে খরচ হয়: প্রতি 5 ঘণ্টার একটি limit ও একটি weekly limit। কত বাকি আছে তা Settings → Usage এ দেখা যায়।"]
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
