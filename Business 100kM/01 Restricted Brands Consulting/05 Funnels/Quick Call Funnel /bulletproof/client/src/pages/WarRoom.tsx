/*
 * WAR ROOM PAGE — BULLETPROOF SERGIO
 * Design: Dark Ops Tactical — Military precision meets high-ticket consulting
 * Philosophy: Every restricted brand is fighting a war. We give them the weapons.
 * Colors: Near-black + blood red accent + tactical amber — zero green
 * Typography: Syne condensed heavy + DM Sans — aggressive but controlled
 * Layout: Full-bleed sections, grid-based intel cards, tactical UI elements
 */

import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import SocialProofPopup from "@/components/SocialProofPopup";
import useBookingRedirect from "@/hooks/useBookingRedirect";

const SERGIO_NYC = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-nyc_7e8606b9.png";
const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/";

/* Image optimization proxy — resizes + converts to WebP on the fly (wsrv.nl) */
const opt = (url: string, w: number) =>
  `https://wsrv.nl/?url=${url.replace(/^https?:\/\//, "")}&w=${w}&output=webp&we`;

const WR_LOGOS = [
  { url: CDN + "1_7e19ba5a.png",  name: "Eyce" },
  { url: CDN + "2_16acc23b.png",  name: "Client" },
  { url: CDN + "3_15e28743.png",  name: "Client" },
  { url: CDN + "4_d55f1f91.png",  name: "Client" },
  { url: CDN + "5_ca39ef27.png",  name: "Herb Dispo" },
  { url: CDN + "6_fe3e87a6.png",  name: "Client" },
  { url: CDN + "7_8fbc23f2.png",  name: "Client" },
  { url: CDN + "8_c6b11b1e.png",  name: "Client" },
  { url: CDN + "9_ae76c88a.png",  name: "Client" },
  { url: CDN + "10_5b30b008.png", name: "Client" },
  { url: CDN + "11_4a5f0278.png", name: "Client" },
  { url: CDN + "12_a9e8a90d.png", name: "Client" },
  { url: CDN + "13_9f1088cb.png", name: "Client" },
  { url: CDN + "14_9019a147.png", name: "Client" },
  { url: CDN + "15_0c7e24b4.png", name: "Client" },
  { url: CDN + "16_fa2a28d3.png", name: "Client" },
  { url: CDN + "17_c03e0620.png", name: "Client" },
  { url: CDN + "18_a10945e4.png", name: "Client" },
  { url: CDN + "19_9a3b9249.png", name: "Client" },
  { url: CDN + "20_43769713.png", name: "Client" },
  { url: CDN + "21_5b1b3b43.png", name: "Client" },
  { url: CDN + "22_0cf08d2f.png", name: "Client" },
  { url: CDN + "23_57254c5a.png", name: "Client" },
  { url: CDN + "24_3faa3544.png", name: "Client" },
  { url: CDN + "25_31f0078a.png", name: "Client" },
  { url: CDN + "26_21ad37c7.png", name: "Client" },
  { url: CDN + "27_ceab91ba.png", name: "Client" },
  { url: CDN + "28_9972955e.png", name: "Client" },
  { url: CDN + "29_c57a043c.png", name: "Client" },
  { url: CDN + "30_2479f98b.png", name: "Client" },
  { url: CDN + "31_e886999e.png", name: "Client" },
  { url: CDN + "32_9fc7ed58.png", name: "Client" },
  { url: CDN + "33_94bd464b.png", name: "Client" },
  { url: CDN + "34_e737a204.png", name: "Client" },
  { url: CDN + "35_53089cc3.png", name: "Client" },
  { url: CDN + "36_9f5280aa.png", name: "Client" },
  { url: CDN + "37_c3eec15f.png", name: "Client" },
  { url: CDN + "38_d9055d22.png", name: "Client" },
  { url: CDN + "39_e72a38c4.png", name: "Client" },
  { url: CDN + "40_0b46dc0f.png", name: "Client" },
  { url: CDN + "41_b76e1b20.png", name: "Client" },
  { url: CDN + "42_8154a1de.png", name: "Client" },
  { url: CDN + "43_e1f0e32b.png", name: "Client" },
  { url: CDN + "44_e7c2f1e1.png", name: "Client" },
  { url: CDN + "45_9b33d119.png", name: "Client" },
  { url: CDN + "46_cfad5572.png", name: "Client" },
  { url: CDN + "47_da465011.png", name: "Client" },
  { url: CDN + "48_62ca021a.png", name: "Client" },
  { url: CDN + "49_eaf250b8.png", name: "Client" },
];

const WR_YT = [
  { id: "xNrQfig3eYk", title: "Myron — THCA E-Commerce", sub: "$0 to $500/day in 30 days" },
  { id: "S5bYV1MXHW8", title: "DubCharge Review", sub: "Cannabis · Vaporizers · Smoke" },
  { id: "XU21uDFIO-A", title: "Pharaoh Smoke Shop", sub: "Smoke · Vape · Cannabis" },
  { id: "v5-FTfDV4WU", title: "Kyu Cho — Kures.co", sub: "Kratom · 7-Hydroxy · E-Commerce" },
  { id: "7PsquJyBis4", title: "Synergy Innovation", sub: "DaVinci Vaporizer + Eyce Molds" },
  { id: "53UE0aPtjRE", title: "MadKanna Review", sub: "THCA E-Commerce" },
  { id: "FRRoEv0lbck", title: "DABBS Dispensary", sub: "20+ Locations Mississippi" },
  { id: "kyGdTSP9Zho", title: "William Downs", sub: "Illuminated Distillates" },
];

/* ─── VIDEO MODAL ─── */
function WRVideoModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "100%", maxWidth: 900, aspectRatio: "16/9" }}>
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`} allow="autoplay; encrypted-media" allowFullScreen style={{ width: "100%", height: "100%", border: "none", borderRadius: 6 }} />
        <button onClick={onClose} style={{ position: "absolute", top: -40, right: 0, background: "none", border: "none", color: "#fff", fontSize: "1.4rem", cursor: "pointer" }}>✕ Close</button>
      </div>
    </div>
  );
}

/* ─── TACTICAL COUNTER ─── */
function TacticalCounter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        const dur = 1600;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(target * ease));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: "clamp(2rem, 5vw, 3rem)",
        fontWeight: 800,
        color: "#ef4444",
        lineHeight: 1,
        letterSpacing: "-0.02em",
      }}>
        {value}{suffix}
      </div>
      <div style={{ fontSize: "0.7rem", color: "#6b6b6b", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "0.35rem" }}>
        {label}
      </div>
    </div>
  );
}

/* ─── SCROLL REVEAL ─── */
function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("wr-visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".wr-fade").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─── FORM STATE ─── */
interface FormData {
  name: string;
  email: string;
  phone: string;
  revenue: string;
  niche: string;
  problem: string;
}

/* ─── CALENDLY MODAL ─── */
function WRCalendlyModal({ onClose }: { onClose: () => void }) {
  useBookingRedirect(onClose);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.9)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 8, width: "100%", maxWidth: 760, maxHeight: "92vh", overflow: "visible", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1rem", background: "#0a0a0a", borderBottom: "2px solid #ef4444" }}>
          <span style={{ color: "#fff", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>BOOK YOUR 10-MINUTE QUICK CALL</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#aaa", fontSize: "1.5rem", cursor: "pointer", lineHeight: 1 }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", minHeight: 0, maxHeight: "calc(92vh - 52px)", WebkitOverflowScrolling: "touch" }}>
          <iframe
            src="https://api.leadconnectorhq.com/widget/booking/KxVLud1w4cbTPGgJZcgu"
            style={{ width: "100%", border: "none", height: 800, display: "block" }}
            scrolling="yes"
            id="KxVLud1w4cbTPGgJZcgu_wr_modal"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
          />
        </div>
      </div>
    </div>
  );
}

export default function WarRoom() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [showCalendly, setShowCalendly] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "", email: "", phone: "", revenue: "", niche: "", problem: "",
  });
  const [stickyVisible, setStickyVisible] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const handler = () => setStickyVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const update = (k: keyof FormData, v: string) => setFormData((p) => ({ ...p, [k]: v }));
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/thank-you");
  };

  const inp: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 4,
    padding: "0.85rem 1rem",
    color: "#f2f2f2",
    fontSize: "0.9rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
  };

  const lbl: React.CSSProperties = {
    display: "block",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#6b6b6b",
    marginBottom: "0.45rem",
  };

  return (
    <div style={{ background: "#060606", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>

      <style>{`
        .wr-fade { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .wr-fade.wr-visible { opacity: 1; transform: translateY(0); }
        .wr-delay-1 { transition-delay: 0.1s; }
        .wr-delay-2 { transition-delay: 0.2s; }
        .wr-delay-3 { transition-delay: 0.3s; }
        .wr-delay-4 { transition-delay: 0.4s; }
        .wr-inp:focus { border-color: rgba(239,68,68,0.5) !important; }
        .wr-select:focus { border-color: rgba(239,68,68,0.5) !important; }
        .wr-card:hover { border-color: rgba(239,68,68,0.2) !important; transform: translateY(-2px); }
        @keyframes wr-blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes wr-scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(100%)} }
        @keyframes wr-pulse-red { 0%,100%{box-shadow:0 0 0 0 rgba(239,68,68,0.4)} 50%{box-shadow:0 0 0 8px rgba(239,68,68,0)} }
        @media (max-width: 640px) {
          .wr-hero-grid { grid-template-columns: 1fr !important; }
          .wr-stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .wr-cta-row { flex-direction: column !important; }
          .wr-cta-row button, .wr-cta-row a { width: 100% !important; }
          .wr-two-col { grid-template-columns: 1fr !important; }
          .wr-three-col { grid-template-columns: 1fr !important; }
          .wr-about-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 900px) {
          .wr-three-col { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>

      {/* ─── STICKY BAR ─── */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(6,6,6,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(239,68,68,0.15)",
        padding: "0.7rem 1.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem",
        transform: stickyVisible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.35s ease",
      }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.85rem", fontWeight: 800, color: "#f2f2f2", letterSpacing: "0.06em" }}>
          BULLET<span style={{ color: "#ef4444" }}>PROOF</span> SERGIO
        </span>
        <button
          onClick={() => { setShowCalendly(true); }}
          style={{
            background: "#ef4444", color: "#fff", border: "none",
            fontFamily: "'Syne', sans-serif", fontSize: "0.75rem", fontWeight: 700,
            letterSpacing: "0.08em", textTransform: "uppercase",
            padding: "0.5rem 1.25rem", borderRadius: 3, cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#dc2626")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#ef4444")}
        >
          Deploy Now →
        </button>
      </div>

      {/* ─── HERO ─── */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        background: "linear-gradient(135deg, #060606 0%, #0f0606 50%, #060606 100%)",
        borderBottom: "1px solid rgba(239,68,68,0.1)",
        position: "relative", overflow: "hidden",
        padding: "6rem 0 4rem",
      }}>
        {/* Tactical grid overlay */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "linear-gradient(rgba(239,68,68,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(239,68,68,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }} />
        {/* Scan line */}
        <div style={{
          position: "absolute", left: 0, right: 0, height: 1,
          background: "linear-gradient(90deg, transparent, rgba(239,68,68,0.3), transparent)",
          animation: "wr-scan 4s linear infinite",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem", width: "100%", position: "relative", zIndex: 1 }}>
          <div className="wr-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4rem", alignItems: "center" }}>
            <div>
              {/* Status badge */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: 3, padding: "0.35rem 0.85rem", marginBottom: "2rem",
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444", animation: "wr-pulse-red 2s infinite" }} />
                <span style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#ef4444" }}>
                  INTEL BRIEFING — RESTRICTED BRANDS ONLY
                </span>
              </div>

              <h1 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(1.9rem, 5.5vw, 5.5rem)",
                fontWeight: 800,
                wordBreak: "break-word",
                overflowWrap: "break-word",
                maxWidth: "100%",
                color: "#f2f2f2",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                marginBottom: "1.5rem",
                textTransform: "uppercase",
              }}>
                YOUR ADS<br />
                ARE BEING<br />
                <span style={{ color: "#ef4444" }}>KILLED.</span><br />
                <span style={{ fontSize: "0.55em", color: "#6b6b6b", letterSpacing: "0.02em" }}>WE KNOW WHY.</span>
              </h1>

              <p style={{ fontSize: "1.05rem", color: "#a8a8a8", lineHeight: 1.7, maxWidth: 520, marginBottom: "2.5rem" }}>
                Meta is not your enemy. Your system is. We build compliant acquisition infrastructure for restricted brands that need to scale past $100K/month — without getting flagged, banned, or burned.
              </p>

              <div className="wr-cta-row" style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
                <button
                  onClick={() => { setShowCalendly(true); }}
                   style={{
                    background: "#ef4444", color: "#fff", border: "none",
                    fontFamily: "'Syne', sans-serif", fontSize: "0.85rem", fontWeight: 700,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                    padding: "1rem 2rem", borderRadius: 3, cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: "0 0 24px rgba(239,68,68,0.3)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#dc2626"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  📞 Request Briefing Call
                </button>
                <span style={{ fontSize: "0.78rem", color: "#5a5a5a" }}>10 minutes. No pitch. Just intel.</span>
              </div>
            </div>

            {/* Tactical stats panel */}
            <div style={{
              background: "rgba(239,68,68,0.04)",
              border: "1px solid rgba(239,68,68,0.15)",
              borderRadius: 4,
              padding: "2rem",
              minWidth: 220,
            }}>
              <div style={{ fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#ef4444", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ animation: "wr-blink 1.5s infinite" }}>●</span> LIVE STATS
              </div>
              {[
                { target: 148, suffix: "+", label: "Brands Deployed" },
                { target: 4, suffix: ".8x", label: "Avg ROAS" },
                { target: 0, suffix: "", label: "Accounts Banned Post-Onboard" },
                { target: 90, suffix: " days", label: "Avg Time to $100K" },
              ].map((s) => (
                <div key={s.label} style={{ marginBottom: "1.5rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <TacticalCounter {...s} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── INTEL STRIP ─── */}
      <div style={{
        background: "#0a0a0a",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "1.25rem 0",
        overflow: "hidden",
      }}>
        <div style={{
          display: "flex", gap: "3rem", alignItems: "center",
          animation: "marquee 30s linear infinite",
          whiteSpace: "nowrap",
        }}>
          {[
            "SmokOn — Los Angeles", "Mintz — New York", "General Smok — Houston",
            "Herb Distro — North Carolina", "Higher Tolerance — Albany",
            "Kulture — Virginia", "Pharaoh — Dallas", "Zeus — Los Angeles",
            "Grooby — Washington DC", "Ocho Select — Dallas", "DubCharge — Houston",
            "Skin Dipt — Maryland", "Herb.DC — Washington DC", "Rip In Drip — Texas",
            "Ultra 93 Hemp", "Cigar Daily — Arizona", "1 & 9 Store — New Jersey",
            "DaVinci & Eyce", "Guru Smoks", "Kultivate Wellness — Virginia",
          ].concat([
            "SmokOn — Los Angeles", "Mintz — New York", "General Smok — Houston",
            "Herb Distro — North Carolina", "Higher Tolerance — Albany",
          ]).map((name, i) => (
            <span key={i} style={{
              fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em",
              textTransform: "uppercase", color: "#3a3a3a",
              display: "flex", alignItems: "center", gap: "1rem", flexShrink: 0,
            }}>
              <span style={{ color: "#ef4444", fontSize: "0.5rem" }}>◆</span>
              {name}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* ─── THREAT ASSESSMENT (Problem) ─── */}
      <section style={{ padding: "6rem 0", background: "#060606" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem" }}>
          <div className="wr-fade">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: 20, height: 1, background: "#ef4444" }} />
              <span style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ef4444", fontWeight: 500 }}>
                Threat Assessment
              </span>
            </div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "#f2f2f2", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "-0.01em" }}>
              The 6 Reasons Your<br />Restricted Brand Can't Scale
            </h2>
            <p style={{ fontSize: "0.95rem", color: "#6b6b6b", maxWidth: 560, marginBottom: "3rem", lineHeight: 1.7 }}>
              These are not opinions. These are patterns we've seen across 148+ restricted brands before they came to us.
            </p>
          </div>

          <div className="wr-three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "rgba(255,255,255,0.05)" }}>
            {[
              { code: "01", threat: "Compliant Creative Gap", desc: "Your creative team doesn't understand Meta's policy layer. Every ad is a gamble." },
              { code: "02", threat: "Account Architecture Failure", desc: "Your ad account structure triggers automated flags before humans even review." },
              { code: "03", threat: "Generic Agency Playbook", desc: "Your agency uses the same playbook for every client. Restricted brands need a different system." },
              { code: "04", threat: "No Acquisition System", desc: "You have campaigns, not a system. Campaigns stop. Systems compound." },
              { code: "05", threat: "Inconsistent Lead Quality", desc: "Traffic is coming in but prospects don't show up, don't close, don't convert." },
              { code: "06", threat: "No Compliance Framework", desc: "You're reacting to bans instead of preventing them. Reactive is expensive." },
            ].map(({ code, threat, desc }) => (
              <div
                key={code}
                className="wr-card wr-fade"
                style={{
                  background: "#060606", padding: "2rem",
                  transition: "border-color 0.2s, transform 0.2s",
                  border: "1px solid transparent",
                  cursor: "default",
                }}
              >
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.65rem", letterSpacing: "0.16em", color: "#ef4444", marginBottom: "1rem", fontWeight: 700 }}>
                  THREAT/{code}
                </div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#f2f2f2", marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.02em" }}>
                  {threat}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "#6b6b6b", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MISSION RESULTS (Case Studies) ─── */}
      <section style={{ padding: "6rem 0", background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem" }}>
          <div className="wr-fade">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: 20, height: 1, background: "#ef4444" }} />
              <span style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ef4444", fontWeight: 500 }}>
                Mission Results
              </span>
            </div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, color: "#f2f2f2", marginBottom: "3rem", textTransform: "uppercase" }}>
              Brands We've Deployed
            </h2>
          </div>

          <div className="wr-three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            {[
              { brand: "Mintz", loc: "New York, NY", cat: "THCA / Cannabis", result: "$0 → $84K/month", metric: "6.1x ROAS", days: "7 days", detail: "Completely banned. Built compliant framework. First sale in 7 days." },
              { brand: "SmokOn", loc: "Los Angeles, CA", cat: "Premium Vape", result: "+62% Revenue", metric: "3.9x ROAS", days: "90 days", detail: "Flagged twice. Rebuilt account architecture. Zero flags since launch." },
              { brand: "Higher Tolerance", loc: "Albany, NY", cat: "Kratom / Supplements", result: "96 sales", metric: "13x ROAS", days: "30 days", detail: "Repeated rejections. New creative system. 13x ROAS in first month." },
              { brand: "Herb Distro", loc: "North Carolina", cat: "CBD / E-Commerce", result: "$22K → $97K", metric: "4.2x ROAS", days: "120 days", detail: "Agency burned 6 months of budget. Rebuilt from scratch. Consistent." },
              { brand: "General Smok", loc: "Houston, TX", cat: "Multi-Location Retail", result: "+40% Foot Traffic", metric: "3.5x ROAS", days: "60 days", detail: "No paid strategy. Built dual-channel system for store + online." },
              { brand: "Kulture", loc: "Virginia", cat: "Premium Retail", result: "-40% CPL", metric: "5.1x ROAS", days: "45 days", detail: "Constant review flags. Compliance overhaul. Zero account flags post-onboard." },
            ].map(({ brand, loc, cat, result, metric, days, detail }) => (
              <div
                key={brand}
                className="wr-fade"
                style={{
                  background: "#0d0d0d",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 4,
                  padding: "1.5rem",
                  position: "relative",
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(239,68,68,0.2)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #ef4444, transparent)" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", fontWeight: 800, color: "#f2f2f2", textTransform: "uppercase" }}>{brand}</div>
                    <div style={{ fontSize: "0.68rem", color: "#5a5a5a", marginTop: "0.15rem" }}>{loc}</div>
                  </div>
                  <span style={{ fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#ef4444", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 2, padding: "0.2rem 0.5rem" }}>
                    {cat}
                  </span>
                </div>
                <p style={{ fontSize: "0.82rem", color: "#6b6b6b", lineHeight: 1.6, marginBottom: "1rem" }}>{detail}</p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  {[result, metric, days].map((v) => (
                    <div key={v} style={{
                      background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.12)",
                      borderRadius: 3, padding: "0.3rem 0.65rem",
                      fontFamily: "'Syne', sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "#ef4444",
                    }}>
                      {v}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OPERATOR PROFILE ─── */}
      <section style={{ padding: "6rem 0", background: "#060606", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem" }}>
          <div className="wr-about-grid wr-fade" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "start", maxWidth: 800 }}>
            <div style={{
              width: 160, height: 200, borderRadius: 4,
              border: "1px solid rgba(239,68,68,0.2)",
              overflow: "hidden", flexShrink: 0,
              position: "relative",
            }}>
              <img src={opt(SERGIO_NYC, 800)} alt="Bulletproof Sergio" loading="lazy" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(transparent, rgba(6,6,6,0.9))" }} />
            </div>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <span style={{ width: 20, height: 1, background: "#ef4444" }} />
                <span style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ef4444", fontWeight: 500 }}>Operator Profile</span>
              </div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.8rem", fontWeight: 800, color: "#f2f2f2", textTransform: "uppercase", marginBottom: "0.25rem" }}>
                Bulletproof Sergio
              </h2>
              <p style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#ef4444", marginBottom: "1.25rem" }}>
                Restricted-Category Meta Ads Specialist
              </p>
              <p style={{ fontSize: "0.95rem", color: "#a8a8a8", lineHeight: 1.8, marginBottom: "1rem", maxWidth: 520 }}>
                6+ years operating inside restricted and sensitive-category Meta advertising. Built acquisition systems for 148+ brands across cannabis, vape, CBD, kratom, adult wellness, and premium retail — categories that generic agencies won't touch.
              </p>
              <p style={{ fontSize: "0.95rem", color: "#a8a8a8", lineHeight: 1.8, maxWidth: 520 }}>
                The work is simple: build a compliant system that generates predictable demand, protect the account, and scale revenue. No theory. No templates. Operator-grade execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── APPLY / FORM ─── */}
      <section id="apply" style={{ padding: "6rem 0", background: "#0a0a0a", borderTop: "1px solid rgba(239,68,68,0.1)" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 1.5rem" }}>
          <div className="wr-fade" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: 20, height: 1, background: "#ef4444" }} />
              <span style={{ fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#ef4444", fontWeight: 500 }}>Request Briefing</span>
              <span style={{ width: 20, height: 1, background: "#ef4444" }} />
            </div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, color: "#f2f2f2", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Ready to Deploy?
            </h2>
            <p style={{ fontSize: "0.95rem", color: "#6b6b6b", lineHeight: 1.7 }}>
              10-minute briefing call. We assess your situation. If there's a fit, we move fast.
            </p>
          </div>

          <div style={{
            background: "#0d0d0d",
            border: "1px solid rgba(239,68,68,0.15)",
            borderRadius: 4,
            padding: "2.5rem",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #ef4444, #dc2626, transparent)" }} />

            {/* Step indicator */}
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
              {[1, 2, 3].map((s) => (
                <div key={s} style={{
                  height: 3, flex: 1, borderRadius: 2,
                  background: s <= step ? "#ef4444" : "rgba(255,255,255,0.08)",
                  transition: "background 0.3s",
                }} />
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#ef4444", marginBottom: "1.5rem" }}>
                    Step 1 — Identify
                  </p>
                  <div style={{ display: "grid", gap: "1.25rem" }}>
                    <div>
                      <label style={lbl}>Full Name</label>
                      <input className="wr-inp" style={inp} placeholder="Your name" value={formData.name} onChange={(e) => update("name", e.target.value)} required />
                    </div>
                    <div>
                      <label style={lbl}>Email</label>
                      <input className="wr-inp" style={inp} type="email" placeholder="your@email.com" value={formData.email} onChange={(e) => update("email", e.target.value)} required />
                    </div>
                    <div>
                      <label style={lbl}>Phone</label>
                      <input className="wr-inp" style={inp} type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={(e) => update("phone", e.target.value)} required />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    style={{
                      width: "100%", marginTop: "1.5rem",
                      background: "#ef4444", color: "#fff", border: "none",
                      fontFamily: "'Syne', sans-serif", fontSize: "0.82rem", fontWeight: 700,
                      letterSpacing: "0.1em", textTransform: "uppercase",
                      padding: "0.9rem", borderRadius: 3, cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#dc2626")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#ef4444")}
                  >
                    Continue →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#ef4444", marginBottom: "1.5rem" }}>
                    Step 2 — Assess
                  </p>
                  <div style={{ display: "grid", gap: "1.25rem" }}>
                    <div>
                      <label style={lbl}>Current Monthly Revenue</label>
                      <select className="wr-select" style={{ ...inp, appearance: "none" }} value={formData.revenue} onChange={(e) => update("revenue", e.target.value)} required>
                        <option value="">Select range</option>
                        <option>$10K – $20K/month</option>
                        <option>$20K – $50K/month</option>
                        <option>$50K – $100K/month</option>
                        <option>$100K+/month</option>
                      </select>
                    </div>
                    <div>
                      <label style={lbl}>Brand Category</label>
                      <select className="wr-select" style={{ ...inp, appearance: "none" }} value={formData.niche} onChange={(e) => update("niche", e.target.value)} required>
                        <option value="">Select category</option>
                        <option>THCA / Cannabis</option>
                        <option>CBD / Hemp</option>
                        <option>Vape / Smoke Shop</option>
                        <option>Kratom / Supplements</option>
                        <option>Adult Wellness</option>
                        <option>Premium Retail</option>
                        <option>Other Restricted</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
                    <button type="button" onClick={() => setStep(1)} style={{ flex: 1, background: "transparent", color: "#6b6b6b", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "'Syne', sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "0.9rem", borderRadius: 3, cursor: "pointer" }}>
                      ← Back
                    </button>
                    <button type="button" onClick={() => setStep(3)} style={{ flex: 2, background: "#ef4444", color: "#fff", border: "none", fontFamily: "'Syne', sans-serif", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.9rem", borderRadius: 3, cursor: "pointer", transition: "background 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#dc2626")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#ef4444")}
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#ef4444", marginBottom: "1.5rem" }}>
                    Step 3 — Brief
                  </p>
                  <div>
                    <label style={lbl}>Biggest Current Problem</label>
                    <textarea
                      className="wr-inp"
                      style={{ ...inp, minHeight: 120, resize: "vertical" }}
                      placeholder="Ads getting rejected, account flagged, no consistent lead flow..."
                      value={formData.problem}
                      onChange={(e) => update("problem", e.target.value)}
                      required
                    />
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
                    <button type="button" onClick={() => setStep(2)} style={{ flex: 1, background: "transparent", color: "#6b6b6b", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "'Syne', sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "0.9rem", borderRadius: 3, cursor: "pointer" }}>
                      ← Back
                    </button>
                    <button type="submit" style={{ flex: 2, background: "#ef4444", color: "#fff", border: "none", fontFamily: "'Syne', sans-serif", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.9rem", borderRadius: 3, cursor: "pointer", transition: "background 0.2s", boxShadow: "0 0 24px rgba(239,68,68,0.3)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#dc2626")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#ef4444")}
                    >
                      Request Briefing →
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#3a3a3a", marginTop: "1.25rem" }}>
            We only work with brands doing $20K+/month. Serious inquiries only.
          </p>
        </div>
      </section>

      {/* ─── CLIENT LOGOS MARQUEE ─── */}
      <section style={{ padding: "3rem 0", background: "#060606", borderTop: "1px solid rgba(239,68,68,0.08)", overflow: "hidden" }}>
        <p style={{ textAlign: "center", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3a3a3a", marginBottom: "1.5rem" }}>TRUSTED BY 148+ RESTRICTED BRANDS</p>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ display: "flex", gap: "2.5rem", animation: "wr-marquee 28s linear infinite", width: "max-content" }}>
            {[...WR_LOGOS, ...WR_LOGOS].map((logo, i) => (
              <div key={i} style={{ width: 80, height: 80, borderRadius: 6, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, padding: 8 }}>
                <img src={opt(logo.url, 160)} alt={logo.name} loading="lazy" width={64} height={64} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes wr-marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }`}</style>
      </section>

      {/* ─── YOUTUBE TESTIMONIALS ─── */}
      <section style={{ padding: "4rem 1.5rem", background: "#080808", borderTop: "1px solid rgba(239,68,68,0.08)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <p className="wr-fade" style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#ef4444", marginBottom: "0.5rem" }}>CLIENT PROOF</p>
          <h2 className="wr-fade" style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f2f2f2", marginBottom: "0.75rem" }}>Hear it from the operators.</h2>
          <p className="wr-fade" style={{ fontSize: "0.85rem", color: "#6b6b6b", marginBottom: "2.5rem" }}>Click any video — plays right here, no redirects.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
            {WR_YT.map((v) => (
              <button key={v.id} onClick={() => setActiveVideoId(v.id)} className="wr-fade"
                style={{ display: "block", background: "#0e0e0e", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, overflow: "hidden", cursor: "pointer", textAlign: "left", padding: 0, width: "100%", transition: "border-color 0.2s, transform 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(239,68,68,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
              >
                <div style={{ position: "relative", aspectRatio: "16/9", background: "#000" }}>
                  <img src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`} alt={v.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.35)" }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(239,68,68,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><polygon points="5,3 19,12 5,21" /></svg>
                    </div>
                  </div>
                  <div style={{ position: "absolute", top: 6, left: 6, background: "rgba(239,68,68,0.9)", borderRadius: 3, padding: "2px 6px", fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.08em", color: "#fff", textTransform: "uppercase" }}>WATCH NOW</div>
                </div>
                <div style={{ padding: "0.85rem 1rem" }}>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#f2f2f2", marginBottom: "0.2rem", lineHeight: 1.3 }}>{v.title}</p>
                  <p style={{ fontSize: "0.7rem", color: "#6b6b6b" }}>{v.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CALENDLY BOOKING ─── */}
      <section id="apply" style={{ padding: "4rem 1.5rem", background: "#060606", borderTop: "1px solid rgba(239,68,68,0.08)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p className="wr-fade" style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#ef4444", marginBottom: "0.5rem" }}>DEPLOY YOUR SYSTEM</p>
          <h2 className="wr-fade" style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f2f2f2", marginBottom: "0.75rem" }}>Book your 10-minute briefing.</h2>
          <p className="wr-fade" style={{ fontSize: "0.85rem", color: "#6b6b6b", marginBottom: "2rem" }}>No pitch. No pressure. Direct conversation about fit.</p>
          <div className="wr-fade" style={{ borderRadius: 6, overflow: "hidden", border: "1px solid rgba(239,68,68,0.15)" }}>
            <iframe src="https://api.leadconnectorhq.com/widget/booking/KxVLud1w4cbTPGgJZcgu" style={{ width: "100%", border: "none", minHeight: 700, display: "block", background: "#fff" }} scrolling="no" />
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "#060606", borderTop: "1px solid rgba(255,255,255,0.04)", padding: "2rem 0" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.85rem", fontWeight: 800, color: "#f2f2f2", letterSpacing: "0.06em" }}>
            BULLET<span style={{ color: "#ef4444" }}>PROOF</span> SERGIO
          </span>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <a href="https://www.instagram.com/bulletproof.sergio/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.75rem", color: "#3a3a3a", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3a3a")}
            >
              Instagram
            </a>
            <a href="/" style={{ fontSize: "0.75rem", color: "#3a3a3a", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#6b6b6b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3a3a")}
            >
              ← Main Site
            </a>
          </div>
          <span style={{ fontSize: "0.72rem", color: "#3a3a3a" }}>© 2026 Bulletproof Sergio</span>
        </div>
      </footer>

      {activeVideoId && <WRVideoModal videoId={activeVideoId} onClose={() => setActiveVideoId(null)} />}
      {showCalendly && <WRCalendlyModal onClose={() => setShowCalendly(false)} />}
      <SocialProofPopup />
    </div>
  );
}
