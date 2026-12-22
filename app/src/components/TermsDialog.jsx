import { forwardRef } from "react";
import Icon from "./Icon.jsx";

const TERMS = [
  ["1. অর্ডার ও অ্যাক্টিভেশন", ["Claude Pro 1 Year প্যাক 12 মাসের জন্য, বাকি সব প্যাক 1 মাসের জন্য।", "Claude Max ও Claude Pro 1 Year এ শুধু Bank transfer এ পেমেন্ট নেওয়া হয়।", "Payment confirm হওয়ার পর সাধারণত কয়েক ঘণ্টার মধ্যে প্ল্যান Active করে দেওয়া হয়।", "ChatGPT Shared ছাড়া সব প্ল্যান আপনার নিজের Personal Email এ Active করা হয়।", "ChatGPT Shared এ একই অ্যাকাউন্ট কয়েকজন ব্যবহার করেন। Login আমরা WhatsApp এ দেব, limit ভাগাভাগি হয় এবং অন্যরা আপনার chat দেখতে পারেন।"]],
  ["2. Payment", ["Prime Bank, bKash, Upay, Nagad বা Rocket এ শুধু Send Money / Transfer করুন। Cash Out বা Payment অপশন ব্যবহার করবেন না।", "অর্ডারের সময় সঠিক নাম্বার/Account ও Transaction ID দিন। ভুল তথ্য দিলে অর্ডার confirm করতে দেরি হতে পারে।"]],
  ["3. Warranty", ["প্ল্যানের মেয়াদের মধ্যে কাজ না করলে আমরা ঠিক করে দেব অথবা রিপ্লেস করে দেব, কোনো অতিরিক্ত টাকা লাগবে না।", "Warranty পাবেন না যদি আপনি নিজে পাসওয়ার্ড/Email পরিবর্তন করেন, অথবা AI কোম্পানির নিয়ম ভাঙার কারণে অ্যাকাউন্ট বন্ধ হয়।"]],
  ["4. রিফান্ড", ["প্ল্যান Active করার আগে অর্ডার বাতিল করলে পুরো টাকা ফেরত।", "Active হওয়ার পর রিফান্ড হয় না, তবে সমস্যা হলে Warranty অনুযায়ী ঠিক বা রিপ্লেস করা হবে।", "আমরা Active করতে না পারলে পুরো টাকা ফেরত দেওয়া হবে।", "রিফান্ড যে মাধ্যমে টাকা পাঠিয়েছিলেন সেই মাধ্যমেই ফেরত দেওয়া হয়।"]],
  ["5. অন্যান্য", ["Nexora AI একটি স্বাধীন রিসেলার। আমরা যেসব AI কোম্পানির প্ল্যান বিক্রি করি, তাদের সাথে আমাদের কোনো সম্পর্ক নেই।", "AI কোম্পানিগুলো নিজেদের ফিচার বা লিমিট পরিবর্তন করতে পারে। সেটা আমাদের নিয়ন্ত্রণে নেই।", "যেকোনো সমস্যায় WhatsApp করুন: 01995898170"]]
];

const TermsDialog = forwardRef(function TermsDialog({ close }, ref) {
  return (
    <dialog className="dlg narrow" id="terms" aria-labelledby="termsT" ref={ref} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="dlg-h"><h3 id="termsT">শর্তাবলী ও রিফান্ড নীতি <span>· Terms &amp; refund policy</span></h3><button type="button" className="dlg-x" aria-label="Close" onClick={close}><Icon n="close" /></button></div>
      <div className="dlg-b terms bn">
        {TERMS.map(([h, items]) => <div key={h}><h4>{h}</h4><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></div>)}
      </div>
    </dialog>
  );
});
export default TermsDialog;
