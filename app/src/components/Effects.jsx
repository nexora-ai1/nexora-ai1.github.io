import { useEffect, useRef } from "react";

// Scroll progress bar, back-to-top button and a soft ripple on buttons.
export default function Effects() {
  const bar = useRef(null), top = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      if (top.current) top.current.classList.toggle("show", scrollY > 600);
    };
    const ripple = e => {
      const el = e.target.closest(".btn, .svc, .pay, .tab");
      if (!el || el.disabled) return;
      const r = el.getBoundingClientRect(), s = document.createElement("span"), d = Math.max(r.width, r.height) * 2;
      s.className = "ripple"; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      const box = document.createElement("span"); box.className = "ripple-box"; box.appendChild(s);
      el.appendChild(box); setTimeout(() => box.remove(), 650);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointerdown", ripple);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("pointerdown", ripple); };
  }, []);
  return (
    <>
      <div className="sprog" aria-hidden="true"><i ref={bar} /></div>
      <a className="totop" href="#top" ref={top} aria-label="Back to top">↑</a>
    </>
  );
}
