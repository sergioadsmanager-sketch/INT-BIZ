/*
 * HOME PAGE — BULLETPROOF SERGIO
 * Design: Premium Consulting Firm × Performance Operator × Dark High-End Tech
 * Audience: Founders, CEOs, executive teams in restricted/sensitive categories
 * CTA: 10-Minute Quick Call (low friction, high qualification)
 * Copy: English, direct-response, no bro-marketing
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation } from "wouter";
import SocialProofPopup from "@/components/SocialProofPopup";
import useBookingRedirect from "@/hooks/useBookingRedirect";

/* ─── VIDEO LIGHTBOX MODAL ─── */
function VideoModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.92)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ position: "relative", width: "100%", maxWidth: 900, aspectRatio: "16/9" }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: "none", borderRadius: 8 }}
        />
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: -40, right: 0,
            background: "none", border: "none", color: "#fff",
            fontSize: "1.5rem", cursor: "pointer", lineHeight: 1,
          }}
        >✕ Close</button>
      </div>
    </div>
  );
}

/* ─── ASSET URLS ─── */
const HERO_BG    = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/hero-bg-v2-T5Woudozvak6oc9JRQiSZC.webp";
const CTA_BG     = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/cta-bg-mnC7R8yXgHHUEEp9Lwic9k.webp";
const SERGIO_NYC = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-nyc_7e8606b9.png";
const SERGIO_HOTEL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-hotel-lobby_6d53ece1.png";

/* Image optimization proxy — resizes + converts to WebP on the fly (wsrv.nl, free) */
const opt = (url: string, w: number) =>
  `https://wsrv.nl/?url=${url.replace(/^https?:\/\//, "")}&w=${w}&output=webp&we`;

/* ─── CLIENT LOGOS v3 (49 logos — bright, full color on dark bg) ─── */
const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/";
const LOGOS = [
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

/* ─── YOUTUBE TESTIMONIAL THUMBNAILS ─── */
const YT = (id: string) => `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
const YT_TESTIMONIALS = [
  { id: "xNrQfig3eYk",  title: "Myron Testimonial",                    sub: "THCA E-Commerce",                  thumb: YT("xNrQfig3eYk"),  url: "https://youtu.be/xNrQfig3eYk" },
  { id: "S5bYV1MXHW8",  title: "DubCharge Review",                     sub: "Cannabis · Vaporizers · Smokes",    thumb: YT("S5bYV1MXHW8"),  url: "https://youtu.be/S5bYV1MXHW8" },
  { id: "XU21uDFIO-A",  title: "Pharaoh Review",                       sub: "Smoke · Vape · Cannabis Shop",      thumb: YT("XU21uDFIO-A"),  url: "https://youtu.be/XU21uDFIO-A" },
  { id: "v5-FTfDV4WU",  title: "KYU — Kures Apothecary",               sub: "Kratom · 7 Hydroxy · E-Commerce",   thumb: YT("v5-FTfDV4WU"),  url: "https://youtu.be/v5-FTfDV4WU" },
  { id: "7PsquJyBis4",  title: "Synergy Innovation — DaVinci + Eyce",  sub: "Premium Vaporizer · Accessories",   thumb: YT("7PsquJyBis4"),  url: "https://youtu.be/7PsquJyBis4" },
  { id: "53UE0aPtjRE",  title: "MadKanna Review",                      sub: "THCA E-Commerce",                  thumb: YT("53UE0aPtjRE"),  url: "https://youtu.be/53UE0aPtjRE" },
  { id: "FRRoEv0lbck",  title: "DABBS — 20 Locations",                 sub: "Cannabis Dispensary · Mississippi", thumb: YT("FRRoEv0lbck"),  url: "https://youtu.be/FRRoEv0lbck" },
  { id: "kyGdTSP9Zho",  title: "Illuminated Distillates",              sub: "Cannabis Dispensary",               thumb: YT("kyGdTSP9Zho"),  url: "https://youtu.be/kyGdTSP9Zho" },
  { id: "sksse7rwKTc",  title: "Daniel Burden Testimonial",            sub: "Cannabis Shop",      thumb: YT("sksse7rwKTc"),  url: "https://youtu.be/sksse7rwKTc" },
  { id: "IyvRD-ri2ag",  title: "Sebas Testimonial",                    sub: "Restrictions While Running Ads",    thumb: YT("IyvRD-ri2ag"),  url: "https://youtu.be/IyvRD-ri2ag" },
  { id: "EDzHIOM9wXw",  title: "Malachite Testimonial",                sub: "Premium Preroll Cones",             thumb: YT("EDzHIOM9wXw"),  url: "https://youtu.be/EDzHIOM9wXw" },
  { id: "0dgLXCUwud4",  title: "Oneonta Smoke Shop Review",            sub: "Cannabis & Smoke Shop Products",    thumb: YT("0dgLXCUwud4"),  url: "https://youtu.be/0dgLXCUwud4" },
];

/* ─── HOOKS ─── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useCounter(target: number, suffix = "", decimals = 0) {
  const [value, setValue] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1800;
          const start = performance.now();
          const update = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = target * eased;
            setValue(decimals > 0 ? v.toFixed(decimals) + suffix : Math.round(v) + suffix);
            if (p < 1) requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, decimals]);

  return { ref, value };
}

/* ─── STAT COUNTER ─── */
function StatCounter({ target, suffix = "", decimals = 0, label }: {
  target: number; suffix?: string; decimals?: number; label: string;
}) {
  const { ref, value } = useCounter(target, suffix, decimals);
  return (
    <div style={{ textAlign: "center" }}>
      <span
        ref={ref}
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 4vw, 2.75rem)",
          fontWeight: 800,
          color: "var(--text-primary)",
          display: "block",
          lineHeight: 1,
          marginBottom: "0.4rem",
        }}
      >
        {value}
      </span>
      <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
        {label}
      </span>
    </div>
  );
}

/* ─── FAQ ITEM ─── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        borderBottom: "1px solid var(--border)",
        transition: "border-color 0.2s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: "1.25rem 0",
          background: "none",
          border: "none",
          fontFamily: "var(--font-display)",
          fontSize: "0.95rem",
          fontWeight: 600,
          color: open ? "var(--accent-red-2)" : "var(--text-primary)",
          textAlign: "left",
          cursor: "pointer",
          transition: "color 0.2s",
        }}
      >
        {q}
        <span
          style={{
            flexShrink: 0,
            width: 20,
            height: 20,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              position: "absolute",
              width: 14,
              height: 1.5,
              background: "var(--text-secondary)",
              borderRadius: 2,
            }}
          />
          <span
            style={{
              position: "absolute",
              width: 1.5,
              height: 14,
              background: "var(--text-secondary)",
              borderRadius: 2,
              transform: open ? "rotate(90deg)" : "rotate(0deg)",
              transition: "transform 0.3s",
            }}
          />
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? 400 : 0,
          overflow: "hidden",
          transition: "max-height 0.35s ease",
        }}
      >
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--text-secondary)",
            lineHeight: 1.75,
            paddingBottom: "1.25rem",
          }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

/* ─── TESTIMONIAL SLIDER ─── */
const testimonials = [
  {
    text: "Before working with Sergio, we had been flagged twice and had no predictable lead flow. Within 90 days we had a compliant system running consistently. The account has been stable ever since.",
    name: "Kyu C.",
    title: "Founder, Kures Apothecary — E-Commerce",
    metric: "13x ROAS in 30 days",
  },
  {
    text: "We had tried two agencies before. Neither understood the restrictions. Sergio built the infrastructure from scratch — account setup, creative compliance, funnel structure. Revenue went from $22K to $97K in under four months.",
    name: "Marco R.",
    title: "CEO, Premium Vape Brand — Multi-Location",
    metric: "$22K → $97K/month",
  },
  {
    text: "The quick call was exactly what it promised — 10 minutes, direct, no pitch. We knew within the first week whether Meta was viable for us. It was. The system has been running for six months without a single account issue.",
    name: "Daniela V.",
    title: "Marketing Director, CBD E-Commerce",
    metric: "3.9x ROAS, 0 account flags",
  },
  {
    text: "I was skeptical because we had been burned by generic agencies. Sergio's approach is completely different — compliance-first, data-driven, and built specifically for restricted categories. Our CPL dropped 40% in the first 60 days.",
    name: "James T.",
    title: "Founder, Supplement Brand — DTC",
    metric: "CPL down 40%, ROAS up 4.2x",
  },
  {
    text: "We operate in a sensitive category and had basically given up on paid social. Sergio rebuilt our entire acquisition infrastructure. We went from zero paid traffic to $84K/month in consistent revenue within three months.",
    name: "Sofia M.",
    title: "COO, Restricted Category Retailer",
    metric: "$0 → $84K/month paid revenue",
  },
];

function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const goTo = useCallback((i: number) => {
    setCurrent(((i % total) + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => goTo(current + 1), 6000);
    return () => clearInterval(id);
  }, [current, paused, goTo]);

  const t = testimonials[current];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ maxWidth: 720, margin: "0 auto" }}
    >
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "2.5rem",
          position: "relative",
          overflow: "hidden",
          transition: "border-color 0.2s",
        }}
      >
        {/* Decorative quote */}
        <span
          style={{
            position: "absolute",
            top: "1rem",
            left: "2rem",
            fontFamily: "var(--font-display)",
            fontSize: "6rem",
            lineHeight: 1,
            color: "var(--accent-red)",
            opacity: 0.4,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          "
        </span>
        {/* Green top accent */}
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: 2,
            background: "linear-gradient(90deg, var(--accent-red-2), transparent)",
          }}
        />

        {/* Metric badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            background: "rgba(74,222,128,0.1)",
            border: "1px solid rgba(74,222,128,0.2)",
            borderRadius: 100,
            padding: "0.3rem 0.9rem",
            fontSize: "0.72rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "var(--accent-red-2)",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-red-2)", display: "inline-block" }} />
          {t.metric}
        </div>

        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--text-secondary)",
            lineHeight: 1.8,
            fontStyle: "italic",
            marginBottom: "1.5rem",
          }}
        >
          "{t.text}"
        </p>
        <div>
          <strong style={{ fontSize: "0.9rem", color: "var(--text-primary)", display: "block" }}>
            {t.name}
          </strong>
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.title}</span>
        </div>
      </div>

      {/* Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem" }}>
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: i === current ? 20 : 6,
              height: 6,
              borderRadius: 100,
              background: i === current ? "var(--accent-red-2)" : "var(--text-muted)",
              border: "none",
              padding: 0,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── QUALIFICATION FORM ─── */
type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  website: string;
  bottleneck: string;
  revenue: string;
  challenges: string[];
  commitment: string;
  decisionMaker: string;
};

const REVENUE_OPTIONS = [
  "Under $10K/month",
  "$10K–$20K/month",
  "$20K–$50K/month",
  "$50K–$200K/month",
  "$200K+/month",
];

const CHALLENGE_OPTIONS = [
  "High-risk / restricted industry",
  "Ad accounts blocked or restricted",
  "Tried ads but performance was inconsistent",
  "Running ads but unable to scale",
  "Need compliant creative strategy",
  "No predictable acquisition system",
];

function QualificationForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>({
    firstName: "", lastName: "", email: "", phone: "", website: "",
    bottleneck: "", revenue: "", challenges: [], commitment: "", decisionMaker: "",
  });
  const [, setLocation] = useLocation();

  const update = (field: keyof FormData, value: string | string[]) =>
    setData((d) => ({ ...d, [field]: value }));

  const toggleChallenge = (c: string) => {
    const arr = data.challenges.includes(c)
      ? data.challenges.filter((x) => x !== c)
      : [...data.challenges, c];
    update("challenges", arr);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/thank-you");
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid var(--border-strong)",
    borderRadius: "var(--radius-md)",
    padding: "0.85rem 1rem",
    color: "var(--text-primary)",
    fontSize: "0.9rem",
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    marginBottom: "0.5rem",
  };

  return (
    <div
      id="apply"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "2.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Green top bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)" }} />

      {/* Step indicator */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 100,
              background: s <= step ? "var(--accent-red-2)" : "var(--border-strong)",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      <p style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "0.5rem" }}>
        Step {step} of 3
      </p>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "1.75rem" }}>
        {step === 1 && "Tell us about yourself"}
        {step === 2 && "Tell us about your business"}
        {step === 3 && "Confirm your intent"}
      </h3>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={labelStyle}>First Name *</label>
                <input required style={inputStyle} placeholder="John" value={data.firstName}
                  onChange={(e) => update("firstName", e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Last Name *</label>
                <input required style={inputStyle} placeholder="Smith" value={data.lastName}
                  onChange={(e) => update("lastName", e.target.value)} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Business Email *</label>
              <input required type="email" style={inputStyle} placeholder="john@company.com" value={data.email}
                onChange={(e) => update("email", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Phone Number *</label>
              <input required style={inputStyle} placeholder="+1 (555) 000-0000" value={data.phone}
                onChange={(e) => update("phone", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Website / Business URL *</label>
              <input required style={inputStyle} placeholder="https://yourbrand.com" value={data.website}
                onChange={(e) => update("website", e.target.value)} />
            </div>
            <button
              type="button"
              onClick={() => {
                if (!data.firstName || !data.email || !data.phone) return;
                setStep(2);
              }}
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "0.5rem" }}
            >
              Continue →
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={labelStyle}>Current Monthly Revenue *</label>
              <select required style={{ ...inputStyle, cursor: "pointer" }} value={data.revenue}
                onChange={(e) => update("revenue", e.target.value)}>
                <option value="" disabled>Select revenue range</option>
                {REVENUE_OPTIONS.map((o) => (
                  <option key={o} value={o} style={{ background: "#141414" }}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Which of these apply to your business? *</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.25rem" }}>
                {CHALLENGE_OPTIONS.map((c) => (
                  <label
                    key={c}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.7rem 1rem",
                      background: data.challenges.includes(c) ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${data.challenges.includes(c) ? "rgba(74,222,128,0.3)" : "var(--border)"}`,
                      borderRadius: "var(--radius-md)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={data.challenges.includes(c)}
                      onChange={() => toggleChallenge(c)}
                      style={{ accentColor: "var(--accent-red-2)", width: 16, height: 16, flexShrink: 0 }}
                    />
                    {c}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={labelStyle}>What is your biggest bottleneck right now? *</label>
              <textarea
                required
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
                placeholder="In 2–3 sentences, describe your main challenge..."
                value={data.bottleneck}
                onChange={(e) => update("bottleneck", e.target.value)}
              />
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="button" onClick={() => setStep(1)} className="btn btn-secondary" style={{ flex: 1 }}>
                ← Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!data.revenue || !data.bottleneck) return;
                  setStep(3);
                }}
                className="btn btn-primary"
                style={{ flex: 2 }}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={labelStyle}>How committed are you to solving this in the next 90 days? *</label>
              {[
                { v: "100", l: "100% — Ready to invest and move fast" },
                { v: "80", l: "80% — Close, need to discuss details" },
                { v: "40", l: "40% — Still exploring options" },
              ].map(({ v, l }) => (
                <label
                  key={v}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.7rem 1rem",
                    background: data.commitment === v ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${data.commitment === v ? "rgba(74,222,128,0.3)" : "var(--border)"}`,
                    borderRadius: "var(--radius-md)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    marginBottom: "0.5rem",
                  }}
                >
                  <input
                    type="radio"
                    name="commitment"
                    value={v}
                    checked={data.commitment === v}
                    onChange={() => update("commitment", v)}
                    style={{ accentColor: "var(--accent-red-2)", width: 16, height: 16, flexShrink: 0 }}
                  />
                  {l}
                </label>
              ))}
            </div>
            <div>
              <label style={labelStyle}>Can you make a decision without involving others? *</label>
              {[
                { v: "yes", l: "Yes — I am the decision maker" },
                { v: "no", l: "No — I need to discuss with a partner or team" },
              ].map(({ v, l }) => (
                <label
                  key={v}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.7rem 1rem",
                    background: data.decisionMaker === v ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${data.decisionMaker === v ? "rgba(74,222,128,0.3)" : "var(--border)"}`,
                    borderRadius: "var(--radius-md)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    marginBottom: "0.5rem",
                  }}
                >
                  <input
                    type="radio"
                    name="decisionMaker"
                    value={v}
                    checked={data.decisionMaker === v}
                    onChange={() => update("decisionMaker", v)}
                    style={{ accentColor: "var(--accent-red-2)", width: 16, height: 16, flexShrink: 0 }}
                  />
                  {l}
                </label>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="button" onClick={() => setStep(2)} className="btn btn-secondary" style={{ flex: 1 }}>
                ← Back
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                Schedule My Quick Call →
              </button>
              {/* Note: this button opens Calendly modal */}
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center" }}>
              No Zoom presentation. No generic pitch. Just a 10-minute fit assessment.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

/* ─── MAIN PAGE ─── */
/* ─── CALENDLY MODAL ─── */
function CalendlyModal({ onClose }: { onClose: () => void }) {
  useBookingRedirect(onClose);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ background: "#fff", borderRadius: 12, width: "100%", maxWidth: 760, maxHeight: "92vh", overflow: "visible", position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1rem", borderBottom: "1px solid #eee", background: "#0a0a0a" }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.05em" }}>BOOK YOUR 10-MINUTE QUICK CALL</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#aaa", fontSize: "1.5rem", cursor: "pointer", lineHeight: 1 }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", minHeight: 0, maxHeight: "calc(92vh - 52px)", WebkitOverflowScrolling: "touch" }}>
          <iframe
            src="https://api.leadconnectorhq.com/widget/booking/KxVLud1w4cbTPGgJZcgu"
            style={{ width: "100%", border: "none", height: 800, display: "block" }}
            scrolling="yes"
            id="KxVLud1w4cbTPGgJZcgu_modal"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
          />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  useScrollReveal();

  // Video lightbox state (must be in Home scope, not QualificationForm)
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  // Calendly modal state
  const [showCalendly, setShowCalendly] = useState(false);

  // Sticky bar visibility
  const [stickyVisible, setStickyVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "var(--bg-base)", minHeight: "100vh" }}>

      {/* ─── STICKY CTA BAR ─── */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(8,8,8,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
          padding: "0.75rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          transform: stickyVisible ? "translateY(0)" : "translateY(-100%)",
          transition: "transform 0.35s ease",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            letterSpacing: "0.04em",
          }}
        >
          Bulletproof<span style={{ color: "var(--accent-red-2)" }}>Sergio</span>
        </span>
        <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", display: "none" }} className="md:block">
          Ready to build a predictable acquisition system?
        </p>
        <button
          onClick={() => { setShowCalendly(true); }}
          className="btn btn-primary"
          style={{ padding: "0.55rem 1.25rem", fontSize: "0.78rem" }}
        >
          Book 10-Min Call
        </button>
      </div>

      {/* ─── HERO ─── */}
      <section
        ref={heroRef}
        id="hero"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          paddingTop: "5rem",
          paddingBottom: "5rem",
        }}
      >
        {/* Background — hotel lobby photo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${opt(SERGIO_HOTEL, 1600)})`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
            opacity: 0.28,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(8,8,8,0.95) 40%, rgba(8,8,8,0.7) 100%)",
          }}
        />
        {/* Subtle green glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "10%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1, overflow: "hidden", maxWidth: "100%" }}>
          <div style={{ maxWidth: 760, overflow: "hidden" }}>
            {/* Eyebrow */}
            <p className="fade-up" style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.72rem",
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--accent-red-2)",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}>
              <span style={{ width: 24, height: 1, background: "var(--accent-red-2)", display: "inline-block" }} />
              Restricted Growth Specialist · Meta Ads · Compliance-First
            </p>

            {/* Headline */}
            <h1
              className="fade-up fade-up-delay-1"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.9rem, 5vw, 4.5rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "var(--text-primary)",
                marginBottom: "1.5rem",
                letterSpacing: "-0.02em",
                wordBreak: "break-word",
                overflowWrap: "break-word",
                maxWidth: "100%",
              }}
            >
              Predictable Meta Ads Growth<br />
              for{" "}
              <em
                style={{
                  fontStyle: "normal",
                  color: "var(--accent-red-2)",
                  position: "relative",
                }}
              >
                Restricted Brands
              </em>
            </h1>

            {/* Sub */}
            <p
              className="fade-up fade-up-delay-2"
              style={{
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                maxWidth: 580,
                marginBottom: "2.5rem",
              }}
            >
              If your company is doing $20k–$50k per month but growth still feels inconsistent,
              the issue is rarely just traffic. It is usually the acquisition system behind it.
            </p>

            {/* CTAs */}
            <div className="fade-up fade-up-delay-3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              <button onClick={() => { setShowCalendly(true); }} className="btn btn-primary" style={{ fontSize: "0.9rem", padding: "0.9rem 2rem" }}>
                📞 Book a 10-Minute Quick Call
              </button>
              <button onClick={() => scrollTo("results")} className="btn btn-secondary" style={{ fontSize: "0.9rem", padding: "0.9rem 2rem" }}>
                See Client Results
              </button>
            </div>

            {/* Microcopy */}
            <p className="fade-up fade-up-delay-4" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              No Zoom presentation. No generic agency pitch. Just a fast fit and growth-direction call.
            </p>

            {/* Stats */}
            <div
              className="fade-up"
              style={{
                display: "flex",
                gap: "3rem",
                flexWrap: "wrap",
                marginTop: "4rem",
                paddingTop: "2.5rem",
                borderTop: "1px solid var(--border)",
              }}
            >
              <StatCounter target={148} suffix="+" label="Restricted brands served" />
              <StatCounter target={4.8} suffix="x" decimals={1} label="Average ROAS improvement" />
              <StatCounter target={90} suffix="%" label="Account stability rate" />
              <StatCounter target={8} label="Countries served" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── LOGO MARQUEE CAROUSEL ─── */}
      <section
        style={{
          background: "var(--bg-surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "2rem 0",
          overflow: "hidden",
        }}
      >
        <style>{`
          @keyframes marquee-logos {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .logo-marquee-track {
            display: flex;
            gap: 3rem;
            width: max-content;
            animation: marquee-logos 40s linear infinite;
          }
          .logo-marquee-track:hover { animation-play-state: paused; }
          .logo-item {
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0.55;
            transition: opacity 0.3s;
            flex-shrink: 0;
          }
          .logo-item:hover { opacity: 1; }
          .logo-item img { height: 44px; width: auto; object-fit: contain; max-width: 140px; }
        `}</style>
        <p style={{ textAlign: "center", fontSize: "0.68rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
          Trusted by 148+ restricted brands
        </p>
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
          <div className="logo-marquee-track">
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div key={i} className="logo-item">
                <img src={opt(logo.url, 160)} alt={logo.name} loading="lazy" width={88} height={44} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROBLEM SECTION ─── */}
      <section id="problem" className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container">
          <p className="section-label fade-up">Why Most Restricted Brands Stall</p>
          <h2 className="section-headline fade-up" style={{ maxWidth: 640 }}>
            It’s not a traffic problem.<br />
            It’s an{" "}
            <span style={{ color: "var(--accent-red-2)" }}>acquisition system</span>{" "}
            problem.
          </h2>
          <p className="section-sub fade-up">
            The bottleneck is almost never demand. It is the infrastructure responsible for
            generating and converting that demand at scale — without triggering Meta restrictions.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                title: "Ad Account Instability",
                desc: "Rejected ads, flagged accounts, and inconsistent delivery force the business back to zero every time it starts to build momentum.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ),
                title: "Non-Compliant Creative",
                desc: "Creative that triggers restrictions at the asset level — wrong words, wrong visuals, wrong hook structure — kills performance before any optimization is even possible.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M3 3h18v4H3zM7 7v14M17 7v14M3 21h18" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                title: "Weak Funnel Structure",
                desc: "Traffic lands on pages not built to convert in restricted niches. No relevant proof, wrong positioning, no low-friction next step.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M3 17l4-8 4 4 4-6 4 4" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                title: "Inconsistent Revenue Flow",
                desc: "Revenue swings between good months and dead months without any clear signal about what drove the difference or how to reproduce it.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
                title: "Agencies That Don't Understand Restrictions",
                desc: "Most media buyers have never operated in a restricted niche. They apply generic playbooks that trigger policy violations and waste budget.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2v20M2 12h20" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M7 7l10 10M17 7L7 17" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ),
                title: "No Scaling Process",
                desc: "No documented system for when and how to scale spend, which signals to trust, or how to maintain compliance as volume increases.",
              },
            ].map(({ icon, title, desc }, i) => (
              <div
                key={title}
                className={`fade-up ${i > 0 ? `fade-up-delay-${Math.min(i, 4)}` : ""}`}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem",
                  position: "relative",
                  overflow: "hidden",
                  transition: "border-color 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {/* Red top accent */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)", opacity: 0.4 }} />
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "var(--radius-md)",
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  {icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.6rem" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO THIS IS FOR ─── */}
      <section id="fit" className="section" style={{ background: "var(--bg-surface)" }}>
        <div className="container">
          <p className="section-label fade-up">Qualification</p>
          <h2 className="section-headline fade-up">This is built for a very specific type of business.</h2>
          <p className="section-sub fade-up">
            We work with a limited number of companies at a time. Understanding fit before the call
            saves time on both sides.
          </p>

          <div
            className="fade-up"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1px 1fr",
              gap: "0",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
            }}
          >
            {/* FOR */}
            <div style={{ padding: "2.5rem" }}>
              <p style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--accent-red-2)",
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}>
                <span style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem" }}>✓</span>
                This is for
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {[
                  "Founders, CEOs, and executive teams in restricted or sensitive categories",
                  "Brands already generating $20k–$50k per month with real operational infrastructure",
                  "Businesses with margin, product-market fit, and genuine intent to scale",
                  "Companies that have experienced Meta account issues and need a compliance-aware solution",
                  "Multi-location retail, premium e-commerce, and high-ticket operators",
                  "Teams ready to invest in a repeatable acquisition system, not a one-off experiment",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    <span style={{ color: "var(--accent-red-2)", flexShrink: 0, marginTop: 2 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Divider */}
            <div style={{ background: "var(--border)", width: 1 }} />

            {/* NOT FOR */}
            <div style={{ padding: "2.5rem" }}>
              <p style={{
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--accent-red-2)",
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}>
                <span style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem" }}>✗</span>
                This is not for
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {[
                  "Brand new businesses or pre-revenue startups",
                  "People looking for free strategy advice or consulting",
                  "Low-margin or low-ticket businesses without budget to scale",
                  "Brands that are not operationally ready to handle increased demand",
                  "Side projects, hobby brands, or non-committed operators",
                  "Businesses expecting overnight results without structural commitment",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    <span style={{ color: "var(--accent-red-2)", flexShrink: 0, marginTop: 2 }}>✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── YOUTUBE TESTIMONIALS GRID ─── */}
      <section style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border)", padding: "4rem 0" }}>
        <div className="container">
          <p className="section-label fade-up">Video Testimonials</p>
          <h2 className="section-headline fade-up" style={{ marginBottom: "0.75rem" }}>
            Hear it directly from the brands.
          </h2>
          <p className="section-sub fade-up" style={{ marginBottom: "2.5rem" }}>
            Real operators. Real restricted categories. Real results.
          </p>
          <div
            className="fade-up"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "1rem",
            }}
          >
            {YT_TESTIMONIALS.map((v) => (
              <button
                key={v.id}
                onClick={() => setActiveVideoId(v.id)}
                style={{
                  display: "block",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  transition: "border-color 0.2s, transform 0.2s",
                  textDecoration: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                  width: "100%",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,222,128,0.3)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {/* Thumbnail */}
                <div style={{ position: "relative", paddingTop: "56.25%", background: "#111" }}>
                  <img
                    src={v.thumb}
                    alt={v.title}
                    loading="lazy"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                  {/* Play button overlay */}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(0,0,0,0.3)",
                  }}>
                    <div style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#111">
                        <polygon points="5,3 19,12 5,21" />
                      </svg>
                    </div>
                  </div>
                  {/* ADS FOR SMOKS badge */}
                  <div style={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    background: "rgba(180,30,30,0.9)",
                    borderRadius: 4,
                    padding: "2px 7px",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#fff",
                    textTransform: "uppercase",
                  }}>WATCH NOW</div>
                </div>
                {/* Info */}
                <div style={{ padding: "0.9rem 1rem" }}>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.25rem", lineHeight: 1.3 }}>
                    {v.title}
                  </p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{v.sub}</p>
                </div>
              </button>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Click any video to watch — no redirects, plays right here.</p>
          </div>
        </div>
      </section>

      {/* ─── CLIENT RESULTS ─── */}
      <section id="results" className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "3rem" }}>
            <div>
              <p className="section-label fade-up">Client Results</p>
              <h2 className="section-headline fade-up">Compliant systems that produce measurable return.</h2>
            </div>
              <button onClick={() => { setShowCalendly(true); }} className="btn btn-ghost fade-up">
              Book Quick Call →
            </button>
          </div>

          {/* Result cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem", marginBottom: "4rem" }}>
            {[
              {
                brand: "SmokOn",
                location: "Los Angeles, CA",
                niche: "Premium Flower / Retail",
                title: "From flagged account to 3.9x ROAS in 90 days",
                challenge: "Account had been flagged twice. Creative was triggering Meta policy violations on every launch. No predictable revenue between campaigns.",
                metrics: [{ v: "3.9x", l: "ROAS" }, { v: "+62%", l: "Revenue Growth" }, { v: "90 days", l: "Timeline" }],
              },
              {
                brand: "Alex",
                location: "New York, NY",
                niche: "Wholesale and Retail / Flower",
                title: "From blocked to $84K/month in under 7 days",
                challenge: "Completely banned from Meta ads. Competitors were running freely while they were stuck. No compliant creative framework in place.",
                metrics: [{ v: "6.1x", l: "ROAS" }, { v: "7 days", l: "To First Sale" }, { v: "$0→$84K", l: "Monthly Revenue" }],
              },
              {
                brand: "General Smok",
                location: "Houston, TX",
                niche: "Ecom Retail",
                title: "Store traffic + online revenue from compliant campaigns",
                challenge: "No paid social strategy. Relying entirely on organic and referrals. Needed both foot traffic and online sales simultaneously.",
                metrics: [{ v: "+40%", l: "Store Traffic" }, { v: "3.5x", l: "Online ROAS" }, { v: "60 days", l: "Timeline" }],
              },
              {
                brand: "Herb Distro",
                location: "North Carolina",
                niche: "Flower / E-Commerce",
                title: "Consistent acquisition replacing 6 months of wasted agency spend",
                challenge: "Generic agency had burned budget with non-compliant creative. Seasonal spikes with no system. Needed predictable monthly revenue.",
                metrics: [{ v: "4.2x", l: "ROAS" }, { v: "$22K→$97K", l: "Monthly Revenue" }, { v: "120 days", l: "Timeline" }],
              },
              {
                brand: "Kures",
                location: "Las Vegas, NV",
                niche: "Kures",
                title: "13x ROAS in 30 days after solving Meta rejections",
                challenge: "Repeated Meta rejections and sudden shutdowns. Every rejection felt like a step backward. No predictable sales flow at all.",
                metrics: [{ v: "13x", l: "ROAS" }, { v: "96 sales", l: "In 30 Days" }, { v: "$15K+", l: "Revenue Tracked" }],
              },
              {
                brand: "DeltaMinds",
                location: "Virginia",
                niche: "Premium Retail / Lifestyle",
                title: "CPL cut by 40% with zero account flags post-onboarding",
                challenge: "Previous agency had no experience with sensitive categories. Account was constantly under review. No creative compliance process.",
                metrics: [{ v: "5.1x", l: "ROAS" }, { v: "-40%", l: "CPL Reduction" }, { v: "0", l: "Account Flags" }],
              },
            ].map(({ brand, location: loc, niche, title, challenge, metrics }, i) => (
              <div
                key={title}
                className={`fade-up ${i > 0 ? `fade-up-delay-${Math.min(i, 4)}` : ""}`}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem",
                  position: "relative",
                  overflow: "hidden",
                  transition: "border-color 0.2s, transform 0.2s",
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,222,128,0.25)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <p style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent-red-2)", fontWeight: 500, margin: 0 }}>
                    {niche}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, color: "var(--text-primary)" }}>{brand}</span>
                    <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>· {loc}</span>
                  </div>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "1.25rem", flex: 1 }}>
                  {challenge}
                </p>
                <div style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                  padding: "0.75rem",
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: "var(--radius-md)",
                  marginBottom: "1rem",
                }}>
                  {metrics.map(({ v, l }) => (
                    <div key={l} style={{ textAlign: "center" }}>
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-red-2)", display: "block" }}>
                        {v}
                      </strong>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial slider */}
          <div className="fade-up">
            <p className="section-label" style={{ justifyContent: "center", display: "flex", marginBottom: "2rem" }}>
              What Clients Say
            </p>
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* ─── THE SYSTEM ─── */}
      <section id="system" className="section" style={{ background: "var(--bg-surface)" }}>
        <div className="container">
          <p className="section-label fade-up">The Framework</p>
          <h2 className="section-headline fade-up">
            The Bulletproof Acquisition System
          </h2>
          <p className="section-sub fade-up">
            Three interconnected phases that build a compliant, scalable, predictable Meta ads
            infrastructure — designed specifically for restricted and sensitive-category brands.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              {
                num: "01",
                title: "Account Infrastructure",
                desc: "Build the right setup, asset structure, and launch sequence. Most accounts fail before the first ad runs because the foundation is wrong. We fix that first.",
                tag: "Foundation",
              },
              {
                num: "02",
                title: "Compliance-First Messaging",
                desc: "Position the offer without triggering unnecessary restrictions. This means understanding exactly what Meta flags, what it allows, and how to communicate your brand's value within those boundaries.",
                tag: "Creative & Copy",
              },
              {
                num: "03",
                title: "Performance Scaling",
                desc: "Optimize for revenue, not vanity metrics. Scale based on actual signal — CPA, ROAS, and conversion data — with a documented process that maintains compliance as volume increases.",
                tag: "Scale & Optimize",
              },
            ].map(({ num, title, desc, tag }, i) => (
              <div
                key={num}
                className={`fade-up ${i > 0 ? `fade-up-delay-${i}` : ""}`}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "2rem",
                  position: "relative",
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,222,128,0.2)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
              >
                <span style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "4rem",
                  fontWeight: 800,
                  color: "rgba(255,255,255,0.04)",
                  lineHeight: 1,
                  display: "block",
                  marginBottom: "0.5rem",
                  letterSpacing: "-0.02em",
                }}>
                  {num}
                </span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem" }}>
                  {title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  {desc}
                </p>
                <span style={{
                  display: "inline-block",
                  fontSize: "0.68rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent-red-2)",
                  border: "1px solid rgba(74,222,128,0.2)",
                  padding: "0.3rem 0.75rem",
                  borderRadius: 100,
                }}>
                  {tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY THE QUICK CALL ─── */}
      <section id="quickcall" className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2.5rem", maxWidth: 720 }}>
            <div>
              <p className="section-label fade-up">The First Step</p>
              <h2 className="section-headline fade-up">Why a 10-minute quick call first?</h2>
              <p className="fade-up" style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "2rem" }}>
                Most founders do not need another 45-minute sales presentation. They need a fast
                answer to four specific questions — and they need it without committing to a long
                meeting with someone they just met.
              </p>
              <button onClick={() => { setShowCalendly(true); }} className="btn btn-primary fade-up">
                Book a 10-Minute Quick Call
              </button>
              <p className="fade-up" style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
                No presentation. No pitch. No pressure.
              </p>
            </div>

            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { n: "01", title: "Is Meta even viable for this business?", desc: "We give a direct answer based on your category, revenue stage, and account history — not a vague 'it depends.'" },
                { n: "02", title: "What is likely blocking predictable growth?", desc: "We identify the most probable bottleneck in your current acquisition system before any engagement begins." },
                { n: "03", title: "What should change first?", desc: "You leave the call with a clear next step — not a proposal, not a pitch deck, just a specific action." },
                { n: "04", title: "Is there a genuine fit to move forward?", desc: "If the fit is real, we discuss what a working engagement looks like. If it is not, we say so directly." },
              ].map(({ n, title, desc }) => (
                <div
                  key={n}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "1rem",
                    padding: "1.25rem",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,222,128,0.2)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
                >
                  <span style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.1rem",
                    fontWeight: 800,
                    color: "var(--accent-red-2)",
                    minWidth: 32,
                    lineHeight: 1,
                    marginTop: 2,
                  }}>
                    {n}
                  </span>
                  <div>
                    <strong style={{ fontSize: "0.9rem", color: "var(--text-primary)", display: "block", marginBottom: "0.3rem", fontFamily: "var(--font-display)" }}>
                      {title}
                    </strong>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="section" style={{ background: "var(--bg-surface)" }}>
        <div className="container">
          <p className="section-label fade-up">Common Questions</p>
          <h2 className="section-headline fade-up">Frequently asked questions.</h2>

          <div className="fade-up" style={{ maxWidth: 760, marginTop: "2.5rem" }}>
            {[
              {
                q: "Can restricted brands really scale on Meta?",
                a: "Yes — but only with the right infrastructure. The restriction is not on the brand, it is on the approach. Brands that build compliant account structures, use policy-aware creative, and operate with a documented launch process can and do scale on Meta. The evidence is in the case studies above.",
              },
              {
                q: "What if our ad accounts were restricted or banned before?",
                a: "Prior restrictions are common among the brands we work with. In most cases, the issue was infrastructure or creative compliance — not the product itself. We assess the account history during the quick call and give a direct view on what is recoverable and what needs to be rebuilt.",
              },
              {
                q: "Is this only for cannabis brands?",
                a: "No. We work with any brand in a restricted or sensitive category that requires compliance-aware acquisition strategy. This includes CBD, vape, premium devices, supplements, adult wellness, firearms accessories, and other categories that face elevated Meta policy scrutiny.",
              },
              {
                q: "Is the quick call actually a sales presentation?",
                a: "No. The quick call is a diagnostic, not a pitch. It is 10 minutes structured around four specific questions: whether Meta is viable for your brand, what is blocking scale, what should change first, and whether there is a genuine fit to work together. If the fit is real, we will discuss what a working engagement looks like. If it is not, we will be direct about that too.",
              },
              {
                q: "How fast can we know if Meta ads are viable for our brand?",
                a: "In most cases, we can give a directional assessment during the 10-minute call itself based on your category, current revenue stage, and account history. A more detailed analysis — including account audit and creative audit — can be completed within the first 5–7 days of engagement.",
              },
              {
                q: "Do you work with premium products and multi-location businesses?",
                a: "Yes. Multi-location retail, premium e-commerce brands, and high-ticket operators are a strong fit for this system. The methodology scales across locations and handles both direct-to-consumer and store-traffic objectives.",
              },
              {
                q: "Do you also help with creative and funnel performance?",
                a: "Yes. Creative compliance, copy strategy, and landing page conversion are core components of the system — not add-ons. Account infrastructure alone does not produce results if the creative or funnel is broken.",
              },
              {
                q: "Do we need a large ad spend budget to start?",
                a: "We work with brands that have the budget to test and scale properly. The specific number depends on the category and objective, but we discuss realistic budget expectations during the quick call. We do not recommend working with clients whose budget cannot support a meaningful signal-gathering phase.",
              },
            ].map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="section" style={{ background: "var(--bg-base)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <p className="section-label fade-up">The Operator Behind the System</p>

          <div
            className="fade-up"
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "3rem",
              alignItems: "start",
              maxWidth: 800,
            }}
          >
            {/* Sergio photo — hotel lobby authority shot */}
            <div
              style={{
                width: 220,
                height: 280,
                borderRadius: "var(--radius-lg)",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                overflow: "hidden",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <img
                src={opt(SERGIO_HOTEL, 800)}
                alt="Bulletproof Sergio"
                loading="lazy"
                width={400}
                height={400}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }}
              />
              {/* Subtle green border accent */}
              <div style={{ position: "absolute", inset: 0, borderRadius: "var(--radius-lg)", border: "1px solid rgba(74,222,128,0.15)", pointerEvents: "none" }} />
            </div>

            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.4rem" }}>
                Bulletproof Sergio
              </h2>
              <p style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "1.25rem" }}>
                Restricted-Category Meta Ads Specialist
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem", maxWidth: 520 }}>
                Sergio is a Meta ads operator specializing in compliance-aware acquisition systems
                for restricted and sensitive-category brands. His work focuses on one specific
                problem: building predictable, scalable demand generation infrastructure for
                companies that generic media buyers cannot serve.
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: 520 }}>
                This is not a broad digital marketing agency. It is a focused operator practice
                built for brands that need more than standard media buying — specifically, brands
                where compliance, account stability, and conversion clarity are non-negotiable
                requirements for any growth system to function.
              </p>
              <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
                {[
                  { v: "6+", l: "Years in restricted categories" },
                  { v: "100+", l: "Brands served" },
                  { v: "8", l: "Countries" },
                ].map(({ v, l }) => (
                  <div key={l} style={{
                    padding: "0.75rem 1.25rem",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    textAlign: "center",
                  }}>
                    <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--accent-red-2)", display: "block" }}>{v}</strong>
                    <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OPERATOR — CREDIBILITY + DIFFERENTIATION ─── */}
      <section className="section" style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border)" }}>
        <div className="container">

          {/* Top: headline + sub + differentiators */}
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start", marginBottom: "3rem" }} className="operator-grid">

              {/* Left: copy */}
              <div className="fade-up">
                <p className="section-label" style={{ marginBottom: "1rem" }}>The Operator</p>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  lineHeight: 1.15,
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.02em",
                }}>
                  Pattern recognition is the only real edge in restricted advertising.
                </h2>
                <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.75rem", maxWidth: 500 }}>
                  Most media buyers react after the ban. We map algorithm behavior patterns before the campaign launches — so we know what Meta will flag before Meta flags it. That's not intuition. That's a system built over six years and 100+ restricted brands.
                </p>

                {/* 3 Differentiators */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {[
                    { icon: "◈", t: "We read algorithm patterns, not just metrics", d: "Every platform has behavioral signatures. We track them to anticipate policy shifts before they become account flags." },
                    { icon: "◈", t: "Compliance is built into the creative, not added after", d: "Generic agencies retrofit compliance. We architect it from the first brief — so the ad never triggers a review in the first place." },
                    { icon: "◈", t: "Every account structure is designed to survive a flag", d: "Infrastructure redundancy, entity separation, and escalation protocols — so a single flag doesn't stop your revenue." },
                  ].map(({ icon, t, d }) => (
                    <div key={t} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                      <span style={{ color: "var(--accent-red-2)", fontSize: "1rem", flexShrink: 0, marginTop: 2 }}>{icon}</span>
                      <div>
                        <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", color: "var(--text-primary)", display: "block", marginBottom: "0.2rem" }}>{t}</strong>
                        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.65 }}>{d}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats row */}
                <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
                  {[
                    { v: "6+", l: "Years in restricted categories" },
                    { v: "100+", l: "Brands served" },
                    { v: "8", l: "Countries" },
                  ].map(({ v, l }) => (
                    <div key={l}>
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 800, color: "var(--accent-red-2)", display: "block", lineHeight: 1 }}>{v}</strong>
                      <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: primary photo */}
              <div className="fade-up" style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                border: "1px solid var(--border)",
                position: "relative",
                aspectRatio: "3/4",
                background: "var(--bg-card)",
              }}>
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-nyc-street_32c2d04d.jpg"
                  alt="Sergio — NYC Street"
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%", display: "block" }}
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 60%)",
                  padding: "2rem 1.25rem 1rem",
                }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", color: "var(--text-primary)", display: "block" }}>Bulletproof Sergio</strong>
                  <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>New York City</span>
                </div>
                {/* Red accent line */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)" }} />
              </div>
            </div>

            {/* Bottom: 2 secondary photos */}
            <div className="fade-up" style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1rem",
              maxWidth: 700,
            }}>
              {[
                { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-professional-01_01512d8c.jpg", alt: "Sergio — Professional", caption: "In the field", pos: "center 15%" },
                { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-nyc-waterfront_c568abea.jpg", alt: "Sergio — NYC Waterfront", caption: "New York City", pos: "center 30%" },
              ].map(({ src, alt, caption, pos }) => (
                <div key={alt} style={{
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  position: "relative",
                  aspectRatio: "4/3",
                  background: "var(--bg-card)",
                }}>
                  <img src={src} alt={alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, display: "block" }} />
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    background: "linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 100%)",
                    padding: "1.25rem 0.85rem 0.6rem",
                  }}>
                    <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.55)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{caption}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      {/* ─── FINAL CTA + CALENDLY BOOKING ─── */}
      <section
        id="final-cta"
        className="section"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "var(--bg-surface)",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, var(--bg-surface) 0%, rgba(15,15,15,0.85) 50%, var(--bg-surface) 100%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p className="section-label fade-up" style={{ justifyContent: "center", display: "flex" }}>Book Your 10-Minute Quick Call</p>
            <h2 className="section-headline fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", maxWidth: 600, margin: "0 auto 1rem" }}>
              Pick a time that works for you.
            </h2>
            <p className="fade-up" style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 480, margin: "0 auto" }}>
              10 minutes. No pitch. No pressure. Just a direct conversation about whether this is the right fit.
            </p>
          </div>
          <div className="fade-up" style={{ maxWidth: 900, margin: "0 auto", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--border)" }}>
            <iframe
              src="https://api.leadconnectorhq.com/widget/booking/KxVLud1w4cbTPGgJZcgu"
              style={{ width: "100%", border: "none", minHeight: 700, display: "block", background: "#fff" }}
              scrolling="no"
              id="KxVLud1w4cbTPGgJZcgu_booking"
            />
          </div>
          <p className="fade-up" style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1.25rem" }}>
            For brands already in motion. Not for beginners. Not for free advice seekers.
          </p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{
        background: "var(--bg-base)",
        borderTop: "1px solid var(--border)",
        padding: "3rem 0 2rem",
      }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "2rem", marginBottom: "2.5rem" }}>
            <div>
              <span style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "var(--text-primary)",
                display: "block",
                marginBottom: "0.5rem",
              }}>
                Bulletproof<span style={{ color: "var(--accent-red-2)" }}>Sergio</span>
              </span>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", maxWidth: 280, lineHeight: 1.6 }}>
                Compliant Meta ads acquisition systems for restricted and sensitive-category brands.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-end" }}>
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                {[
                  { label: "The Problem", id: "problem" },
                  { label: "Results", id: "results" },
                  { label: "The System", id: "system" },
                  { label: "FAQ", id: "faq" },
                  { label: "Book Call", id: "apply" },
                ].map(({ label, id }) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: "0.82rem",
                      color: "var(--text-muted)",
                      cursor: "pointer",
                      transition: "color 0.2s",
                      padding: 0,
                    }}
                    onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"}
                    onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {/* Social links */}
              <div style={{ display: "flex", gap: "1rem" }}>
                <a
                  href="https://www.instagram.com/bulletproof.sergio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "var(--radius-md)",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="var(--text-muted)" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="4" stroke="var(--text-muted)" strokeWidth="2"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="var(--text-muted)"/>
                  </svg>
                </a>
                <a
                  href="https://youtu.be/nRcxs13Z8m4"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "var(--radius-md)",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" stroke="var(--text-muted)" strokeWidth="2"/>
                    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" stroke="var(--text-muted)" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              © 2026 Bulletproof Sergio. All rights reserved.
            </span>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {["Privacy Policy", "Terms of Service"].map((t) => (
                <a key={t} href="#" style={{ fontSize: "0.75rem", color: "var(--text-muted)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ─── MODALS ─── */}
      {activeVideoId && <VideoModal videoId={activeVideoId} onClose={() => setActiveVideoId(null)} />}
      {showCalendly && <CalendlyModal onClose={() => setShowCalendly(false)} />}
      <SocialProofPopup />
    </div>
  );
}
