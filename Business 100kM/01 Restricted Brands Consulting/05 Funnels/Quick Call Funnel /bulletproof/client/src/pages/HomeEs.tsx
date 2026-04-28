/*
 * HOME PAGE — ESPAÑOL — BULLETPROOF SERGIO
 * Traducción completa de Home.tsx al español.
 * Testimonios y métricas se mantienen en inglés (números/marcas).
 * El calendario de reserva es el mismo widget de GHL.
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation } from "wouter";
import SocialProofPopup from "@/components/SocialProofPopup";
import useBookingRedirect from "@/hooks/useBookingRedirect";

const SERGIO_HOTEL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663488305641/cVbDCHWMLCFG7JpgWYngcR/sergio-nyc_7e8606b9.png";

/* Image optimization proxy — resizes + converts to WebP on the fly (wsrv.nl) */
const opt = (url: string, w: number) =>
  `https://wsrv.nl/?url=${url.replace(/^https?:\/\//, "")}&w=${w}&output=webp&we`;

/* ─── SCROLL REVEAL ─── */
function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("wr-visible"); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".fade-up").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ─── VIDEO MODAL ─── */
function VideoModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "100%", maxWidth: 900, aspectRatio: "16/9" }}>
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`} allow="autoplay; encrypted-media" allowFullScreen style={{ width: "100%", height: "100%", border: "none", borderRadius: 6 }} />
        <button onClick={onClose} style={{ position: "absolute", top: -40, right: 0, background: "none", border: "none", color: "#fff", fontSize: "1.4rem", cursor: "pointer" }}>✕ Cerrar</button>
      </div>
    </div>
  );
}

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
      <div style={{ background: "#fff", borderRadius: 8, width: "100%", maxWidth: 760, maxHeight: "92vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem 1rem", background: "#0a0a0a", borderBottom: "2px solid var(--accent-red-2)" }}>
          <span style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>AGENDA TU LLAMADA DE 10 MINUTOS</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#aaa", fontSize: "1.5rem", cursor: "pointer", lineHeight: 1 }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", minHeight: 700 }}>
          <iframe
            src="https://api.leadconnectorhq.com/widget/booking/KxVLud1w4cbTPGgJZcgu"
            style={{ width: "100%", border: "none", height: 800, display: "block" }}
            scrolling="yes"
            id="KxVLud1w4cbTPGgJZcgu_es_modal"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
          />
        </div>
      </div>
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
        paddingBottom: "1.25rem",
        marginBottom: "1.25rem",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "none",
          border: "none",
          width: "100%",
          textAlign: "left",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <span style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.4 }}>{q}</span>
        <span style={{ color: "var(--accent-red-2)", fontSize: "1.2rem", flexShrink: 0, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
      </button>
      {open && (
        <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "0.75rem", maxWidth: 680 }}>{a}</p>
      )}
    </div>
  );
}

/* ─── TESTIMONIAL SLIDER ─── */
const testimonials = [
  {
    quote: "La llamada rápida fue exactamente lo que prometía — 10 minutos, directa, sin pitch. Supimos en la primera semana si Meta era viable para nosotros. Lo era. El sistema lleva seis meses funcionando sin un solo problema de cuenta.",
    name: "Fundador, Categoría Restringida",
    location: "Los Angeles, CA",
  },
  {
    quote: "Habíamos quemado $40K con dos agencias que no entendían las restricciones de Meta. En 90 días con este sistema, pasamos a un ROAS consistente de 4.2x. La diferencia es la infraestructura.",
    name: "CEO, E-Commerce Premium",
    location: "New York, NY",
  },
  {
    quote: "No es solo gestión de anuncios. Es un sistema completo — cuenta, creativos, embudo, escalado. Por primera vez tenemos ingresos predecibles en una categoría que todo el mundo dice que es imposible de anunciar.",
    name: "Director de Marketing, Marca Sensible",
    location: "Miami, FL",
  },
];

function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const goTo = useCallback((i: number) => setCurrent(i), []);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[current];
  return (
    <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
      <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8, fontStyle: "italic", marginBottom: "1.5rem" }}>
        "{t.quote}"
      </p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.06em" }}>
        {t.name}
      </p>
      <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>{t.location}</p>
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

const REVENUE_OPTIONS_ES = [
  "Menos de $10K/mes",
  "$10K–$20K/mes",
  "$20K–$50K/mes",
  "$50K–$200K/mes",
  "$200K+/mes",
];

const CHALLENGE_OPTIONS_ES = [
  "Industria de alto riesgo / restringida",
  "Cuentas de anuncios bloqueadas o restringidas",
  "Probé anuncios pero el rendimiento fue inconsistente",
  "Tengo anuncios corriendo pero no puedo escalar",
  "Necesito una estrategia de creativos compatible",
  "Sin sistema de adquisición predecible",
];

function QualificationFormEs() {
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
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)" }} />
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
        {[1, 2, 3].map((s) => (
          <div key={s} style={{ flex: 1, height: 3, borderRadius: 100, background: s <= step ? "var(--accent-red-2)" : "var(--border)", transition: "background 0.3s" }} />
        ))}
      </div>
      <div style={{ marginBottom: "1.75rem" }}>
        <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "0.4rem" }}>
          Paso {step} de 3
        </p>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 700, color: "var(--text-primary)" }}>
          {step === 1 ? "Cuéntanos sobre tu negocio" : step === 2 ? "Sobre tu situación actual" : "Compromiso y toma de decisiones"}
        </h3>
      </div>
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={labelStyle}>Nombre *</label>
                <input required style={inputStyle} placeholder="Juan" value={data.firstName} onChange={(e) => update("firstName", e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Apellido *</label>
                <input required style={inputStyle} placeholder="García" value={data.lastName} onChange={(e) => update("lastName", e.target.value)} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Email de Negocio *</label>
              <input required type="email" style={inputStyle} placeholder="juan@tuempresa.com" value={data.email} onChange={(e) => update("email", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Número de Teléfono *</label>
              <input required style={inputStyle} placeholder="+1 (555) 000-0000" value={data.phone} onChange={(e) => update("phone", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Sitio Web / URL del Negocio *</label>
              <input required style={inputStyle} placeholder="https://tumarca.com" value={data.website} onChange={(e) => update("website", e.target.value)} />
            </div>
            <button type="button" onClick={() => { if (!data.firstName || !data.email || !data.phone) return; setStep(2); }} className="btn btn-primary" style={{ width: "100%", marginTop: "0.5rem" }}>
              Continuar →
            </button>
          </div>
        )}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={labelStyle}>Ingresos Mensuales Actuales *</label>
              <select required style={{ ...inputStyle, cursor: "pointer" }} value={data.revenue} onChange={(e) => update("revenue", e.target.value)}>
                <option value="" disabled>Selecciona un rango</option>
                {REVENUE_OPTIONS_ES.map((o) => (
                  <option key={o} value={o} style={{ background: "#141414" }}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>¿Cuál de estos aplica a tu negocio? *</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.25rem" }}>
                {CHALLENGE_OPTIONS_ES.map((c) => (
                  <label key={c} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.7rem 1rem", background: data.challenges.includes(c) ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${data.challenges.includes(c) ? "rgba(74,222,128,0.3)" : "var(--border)"}`, borderRadius: "var(--radius-md)", cursor: "pointer", transition: "all 0.2s", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                    <input type="checkbox" checked={data.challenges.includes(c)} onChange={() => toggleChallenge(c)} style={{ accentColor: "var(--accent-red-2)", width: 16, height: 16, flexShrink: 0 }} />
                    {c}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={labelStyle}>¿Cuál es tu mayor obstáculo ahora mismo? *</label>
              <textarea required rows={3} style={{ ...inputStyle, resize: "vertical" }} placeholder="En 2–3 oraciones, describe tu principal desafío..." value={data.bottleneck} onChange={(e) => update("bottleneck", e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="button" onClick={() => setStep(1)} className="btn btn-secondary" style={{ flex: 1 }}>← Atrás</button>
              <button type="button" onClick={() => { if (!data.revenue || !data.bottleneck) return; setStep(3); }} className="btn btn-primary" style={{ flex: 2 }}>Continuar →</button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={labelStyle}>¿Qué tan comprometido estás a resolver esto en los próximos 90 días? *</label>
              {[
                { v: "100", l: "100% — Listo para invertir y moverme rápido" },
                { v: "80", l: "80% — Casi, necesito discutir detalles" },
                { v: "40", l: "40% — Todavía explorando opciones" },
              ].map(({ v, l }) => (
                <label key={v} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.7rem 1rem", background: data.commitment === v ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${data.commitment === v ? "rgba(74,222,128,0.3)" : "var(--border)"}`, borderRadius: "var(--radius-md)", cursor: "pointer", transition: "all 0.2s", fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                  <input type="radio" name="commitment" value={v} checked={data.commitment === v} onChange={() => update("commitment", v)} style={{ accentColor: "var(--accent-red-2)", width: 16, height: 16, flexShrink: 0 }} />
                  {l}
                </label>
              ))}
            </div>
            <div>
              <label style={labelStyle}>¿Puedes tomar una decisión sin involucrar a otros? *</label>
              {[
                { v: "yes", l: "Sí — Soy el tomador de decisiones" },
                { v: "partner", l: "Necesito consultar con un socio/cofundador" },
                { v: "no", l: "No — Hay otros involucrados" },
              ].map(({ v, l }) => (
                <label key={v} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.7rem 1rem", background: data.decisionMaker === v ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${data.decisionMaker === v ? "rgba(74,222,128,0.3)" : "var(--border)"}`, borderRadius: "var(--radius-md)", cursor: "pointer", transition: "all 0.2s", fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                  <input type="radio" name="decisionMaker" value={v} checked={data.decisionMaker === v} onChange={() => update("decisionMaker", v)} style={{ accentColor: "var(--accent-red-2)", width: 16, height: 16, flexShrink: 0 }} />
                  {l}
                </label>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="button" onClick={() => setStep(2)} className="btn btn-secondary" style={{ flex: 1 }}>← Atrás</button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>Agendar Mi Llamada Rápida →</button>
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center" }}>
              Sin presentación de Zoom. Sin pitch genérico. Solo una evaluación de compatibilidad de 10 minutos.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

/* ─── YOUTUBE VIDEOS ─── */
const YT_VIDEOS = [
  { id: "xNrQfig3eYk", title: "Myron — THCA E-Commerce", sub: "$0 a $500/día en 30 días" },
  { id: "S5bYV1MXHW8", title: "DubCharge Review", sub: "Cannabis · Vaporizadores · Humo" },
  { id: "XU21uDFIO-A", title: "Pharaoh Smoke Shop", sub: "Humo · Vape · Cannabis" },
  { id: "v5-FTfDV4WU", title: "Kyu Cho — Kures.co", sub: "Kratom · 7-Hydroxy · E-Commerce" },
  { id: "7PsquJyBis4", title: "Synergy Innovation", sub: "DaVinci Vaporizer + Eyce Molds" },
  { id: "53UE0aPtjRE", title: "MadKanna Review", sub: "THCA E-Commerce" },
  { id: "FRRoEv0lbck", title: "DABBS Dispensary", sub: "20+ Ubicaciones Mississippi" },
  { id: "kyGdTSP9Zho", title: "William Downs", sub: "Illuminated Distillates" },
];

/* ─── MAIN PAGE ─── */
export default function HomeEs() {
  useScrollReveal();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [showCalendly, setShowCalendly] = useState(false);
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

  const openCalendly = () => {
    setShowCalendly(true);
  };

  return (
    <div style={{ background: "var(--bg-base)", minHeight: "100vh" }}>

      {/* ─── STICKY CTA BAR ─── */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(8,8,8,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", transform: stickyVisible ? "translateY(0)" : "translateY(-100%)", transition: "transform 0.35s ease" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.04em" }}>
          Bulletproof<span style={{ color: "var(--accent-red-2)" }}>Sergio</span>
        </span>
        <button onClick={() => scrollTo("apply")} className="btn btn-primary" style={{ padding: "0.55rem 1.25rem", fontSize: "0.78rem" }}>
          Agendar Llamada
        </button>
      </div>

      {/* ─── HERO ─── */}
      <section ref={heroRef} id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: "5rem", paddingBottom: "5rem" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${opt(SERGIO_HOTEL, 1600)})`, backgroundSize: "cover", backgroundPosition: "center top", opacity: 0.28 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,8,0.95) 40%, rgba(8,8,8,0.7) 100%)" }} />
        <div style={{ position: "absolute", top: "20%", right: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative", zIndex: 1, overflow: "hidden", maxWidth: "100%" }}>
          <div style={{ maxWidth: 760, overflow: "hidden" }}>
            <p className="fade-up" style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ width: 24, height: 1, background: "var(--accent-red-2)", display: "inline-block" }} />
              Especialista en Crecimiento Restringido · Meta Ads · Compliance-First
            </p>
            <h1 className="fade-up fade-up-delay-1" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.9rem, 5vw, 4.5rem)", fontWeight: 800, lineHeight: 1.1, color: "var(--text-primary)", marginBottom: "1.5rem", letterSpacing: "-0.02em", wordBreak: "break-word", overflowWrap: "break-word", maxWidth: "100%" }}>
              Crecimiento Predecible en Meta Ads<br />
              para{" "}
              <em style={{ fontStyle: "normal", color: "var(--accent-red-2)", position: "relative" }}>
                Marcas Restringidas
              </em>
            </h1>
            <p className="fade-up fade-up-delay-2" style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: 580, marginBottom: "2.5rem" }}>
              Si tu empresa genera $20K–$50K al mes pero el crecimiento sigue siendo inconsistente,
              el problema rara vez es solo el tráfico. Casi siempre es el sistema de adquisición detrás de él.
            </p>
            <div className="fade-up fade-up-delay-3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              <button onClick={openCalendly} className="btn btn-primary" style={{ fontSize: "0.9rem", padding: "0.9rem 2rem" }}>
                📞 Agendar Llamada Rápida de 10 Min
              </button>
              <button onClick={() => scrollTo("results")} className="btn btn-secondary" style={{ fontSize: "0.9rem", padding: "0.9rem 2rem" }}>
                Ver Resultados de Clientes
              </button>
            </div>
            <p className="fade-up" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Sin presentación. Sin pitch. Sin presión.
            </p>
          </div>
        </div>
      </section>

      {/* ─── PROBLEM SECTION ─── */}
      <section id="problem" className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container">
          <p className="section-label fade-up">Por Qué la Mayoría de las Marcas Restringidas Se Estancan</p>
          <h2 className="section-headline fade-up" style={{ maxWidth: 640 }}>
            La mayoría de las marcas restringidas no tienen un problema de tráfico.<br />
            Tienen un problema de{" "}
            <span style={{ color: "var(--accent-red-2)" }}>sistema de adquisición</span>.
          </h2>
          <p className="section-sub fade-up">
            El cuello de botella casi nunca es la demanda. Es la infraestructura responsable de
            generar y convertir esa demanda a escala — sin activar las restricciones de Meta.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {[
              {
                icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="var(--accent-red-2)" strokeWidth="2"/><path d="M15 9l-6 6M9 9l6 6" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round"/></svg>),
                title: "Creativos No Compatibles",
                desc: "Los creativos que activan restricciones a nivel de activo — palabras incorrectas, visuales incorrectos, estructura de gancho incorrecta — destruyen el rendimiento antes de que cualquier optimización sea posible.",
              },
              {
                icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 3h18v4H3zM7 7v14M17 7v14M3 21h18" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
                title: "Estructura de Embudo Débil",
                desc: "El tráfico llega a páginas no construidas para convertir en nichos restringidos. Sin prueba relevante, posicionamiento incorrecto, sin próximo paso de baja fricción.",
              },
              {
                icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 17l4-8 4 4 4-6 4 4" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
                title: "Flujo de Ingresos Inconsistente",
                desc: "Los ingresos oscilan entre meses buenos y meses muertos sin ninguna señal clara sobre qué impulsó la diferencia o cómo reproducirla.",
              },
              {
                icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
                title: "Agencias Que No Entienden las Restricciones",
                desc: "La mayoría de los compradores de medios nunca han operado en un nicho restringido. Aplican playbooks genéricos que activan violaciones de políticas y desperdician presupuesto.",
              },
              {
                icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round"/><path d="M7 7l10 10M17 7L7 17" stroke="var(--accent-red-2)" strokeWidth="2" strokeLinecap="round"/></svg>),
                title: "Sin Proceso de Escalado",
                desc: "Sin sistema documentado para cuándo y cómo escalar el gasto, qué señales confiar, o cómo mantener el cumplimiento a medida que aumenta el volumen.",
              },
            ].map(({ icon, title, desc }, i) => (
              <div key={title} className={`fade-up ${i > 0 ? `fade-up-delay-${Math.min(i, 4)}` : ""}`} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.75rem", position: "relative", overflow: "hidden", transition: "border-color 0.2s, transform 0.2s" }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)", opacity: 0.4 }} />
                <div style={{ width: 40, height: 40, borderRadius: "var(--radius-md)", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>{icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.6rem" }}>{title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO THIS IS FOR ─── */}
      <section id="fit" className="section" style={{ background: "var(--bg-surface)" }}>
        <div className="container">
          <p className="section-label fade-up">Calificación</p>
          <h2 className="section-headline fade-up">Esto está construido para un tipo muy específico de negocio.</h2>
          <p className="section-sub fade-up">
            Trabajamos con un número limitado de empresas a la vez. Entender la compatibilidad antes de la llamada
            ahorra tiempo a ambas partes.
          </p>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 1px 1fr", gap: "0", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            <div style={{ padding: "2.5rem" }}>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem" }}>✓</span>
                Esto es para
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {[
                  "Fundadores, CEOs y equipos ejecutivos en categorías restringidas o sensibles",
                  "Marcas que ya generan $20K–$50K al mes con infraestructura operativa real",
                  "Negocios con margen, product-market fit e intención genuina de escalar",
                  "Empresas que han tenido problemas con cuentas de Meta y necesitan una solución compliance-aware",
                  "Retail multi-ubicación, e-commerce premium y operadores de alto ticket",
                  "Equipos listos para invertir en un sistema de adquisición repetible, no un experimento único",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    <span style={{ color: "var(--accent-red-2)", flexShrink: 0, marginTop: 2 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: "var(--border)", width: 1 }} />
            <div style={{ padding: "2.5rem" }}>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: 16, height: 16, borderRadius: "50%", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem" }}>✗</span>
                Esto NO es para
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {[
                  "Negocios nuevos o startups sin ingresos",
                  "Personas buscando asesoría estratégica gratuita",
                  "Negocios de bajo margen o bajo ticket sin presupuesto para escalar",
                  "Marcas que no están operativamente listas para manejar mayor demanda",
                  "Proyectos secundarios, marcas hobby u operadores sin compromiso",
                  "Negocios que esperan resultados de la noche a la mañana sin compromiso estructural",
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

      {/* ─── YOUTUBE TESTIMONIALS ─── */}
      <section style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border)", padding: "4rem 0" }}>
        <div className="container">
          <p className="section-label fade-up">Testimonios en Video</p>
          <h2 className="section-headline fade-up" style={{ marginBottom: "0.75rem" }}>
            Escúchalo directamente de las marcas.
          </h2>
          <p className="section-sub fade-up" style={{ marginBottom: "2.5rem" }}>
            Operadores reales. Categorías restringidas reales. Resultados reales.
          </p>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
            {YT_VIDEOS.map((v) => (
              <button key={v.id} onClick={() => setActiveVideoId(v.id)} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden", cursor: "pointer", textAlign: "left", transition: "border-color 0.2s, transform 0.2s", padding: 0 }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ position: "relative", aspectRatio: "16/9", background: "#111" }}>
                  <img src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`} alt={v.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.3)" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(239,68,68,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "0.85rem" }}>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.25rem", lineHeight: 1.3 }}>{v.title}</p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{v.sub}</p>
                </div>
              </button>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Haz clic en cualquier video para ver — sin redirecciones, se reproduce aquí mismo.</p>
          </div>
        </div>
      </section>

      {/* ─── CLIENT RESULTS ─── */}
      <section id="results" className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "3rem" }}>
            <div>
              <p className="section-label fade-up">Resultados de Clientes</p>
              <h2 className="section-headline fade-up">Sistemas compatibles que producen retorno medible.</h2>
            </div>
            <button onClick={openCalendly} className="btn btn-ghost fade-up">Agendar Llamada →</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem", marginBottom: "4rem" }}>
            {[
              { brand: "SmokOn", location: "Los Angeles, CA", niche: "Premium Flower / Retail", title: "De cuenta bloqueada a 3.9x ROAS en 90 días", challenge: "La cuenta había sido bloqueada dos veces. Los creativos activaban violaciones de política de Meta en cada lanzamiento. Sin ingresos predecibles entre campañas.", metrics: [{ v: "3.9x", l: "ROAS" }, { v: "+62%", l: "Crecimiento de Ingresos" }, { v: "90 días", l: "Plazo" }] },
              { brand: "Alex", location: "New York, NY", niche: "Wholesale and Retail / Flower", title: "De bloqueado a $84K/mes en menos de 7 días", challenge: "Completamente baneado de Meta Ads. Los competidores corrían libremente mientras ellos estaban atascados. Sin marco de creativos compatibles.", metrics: [{ v: "6.1x", l: "ROAS" }, { v: "7 días", l: "Primera Venta" }, { v: "$0→$84K", l: "Ingresos Mensuales" }] },
              { brand: "General Smok", location: "Houston, TX", niche: "Ecom Retail", title: "Tráfico a tienda + ingresos online desde campañas compatibles", challenge: "Sin estrategia de social pagado. Dependiendo completamente de orgánico y referidos. Necesitaba tanto tráfico físico como ventas online simultáneamente.", metrics: [{ v: "+40%", l: "Tráfico a Tienda" }, { v: "3.5x", l: "ROAS Online" }, { v: "60 días", l: "Plazo" }] },
              { brand: "Herb Distro", location: "North Carolina", niche: "Flower / E-Commerce", title: "Adquisición consistente reemplazando 6 meses de gasto desperdiciado", challenge: "Agencia genérica quemó presupuesto con creativos no compatibles. Picos estacionales sin sistema. Necesitaba ingresos mensuales predecibles.", metrics: [{ v: "4.2x", l: "ROAS" }, { v: "$22K→$97K", l: "Ingresos Mensuales" }, { v: "120 días", l: "Plazo" }] },
              { brand: "Kures", location: "Las Vegas, NV", niche: "Kratom / E-Commerce", title: "13x ROAS en 30 días después de resolver rechazos de Meta", challenge: "Rechazos repetidos de Meta y cierres repentinos. Cada rechazo se sentía como un paso atrás. Sin flujo de ventas predecible.", metrics: [{ v: "13x", l: "ROAS" }, { v: "96 ventas", l: "En 30 Días" }, { v: "$15K+", l: "Ingresos Rastreados" }] },
              { brand: "DeltaMinds", location: "Virginia", niche: "Premium Retail / Lifestyle", title: "CPL reducido 40% con cero flags de cuenta post-onboarding", challenge: "Agencia anterior sin experiencia en categorías sensibles. Cuenta constantemente bajo revisión. Sin proceso de cumplimiento creativo.", metrics: [{ v: "5.1x", l: "ROAS" }, { v: "-40%", l: "Reducción de CPL" }, { v: "0", l: "Flags de Cuenta" }] },
            ].map(({ brand, location: loc, niche, title, challenge, metrics }, i) => (
              <div key={brand + i} className={`fade-up ${i > 0 ? `fade-up-delay-${Math.min(i, 4)}` : ""}`} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.75rem", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden", transition: "border-color 0.2s, transform 0.2s" }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,222,128,0.2)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <p style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent-red-2)", fontWeight: 500, margin: 0 }}>{niche}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, color: "var(--text-primary)" }}>{brand}</span>
                    <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>· {loc}</span>
                  </div>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem", lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "1.25rem", flex: 1 }}>{challenge}</p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "0.75rem", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius-md)" }}>
                  {metrics.map(({ v, l }) => (
                    <div key={l} style={{ textAlign: "center" }}>
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-red-2)", display: "block" }}>{v}</strong>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="fade-up">
            <p className="section-label" style={{ justifyContent: "center", display: "flex", marginBottom: "2rem" }}>Lo Que Dicen los Clientes</p>
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* ─── THE SYSTEM ─── */}
      <section id="system" className="section" style={{ background: "var(--bg-surface)" }}>
        <div className="container">
          <p className="section-label fade-up">El Framework</p>
          <h2 className="section-headline fade-up">El Sistema de Adquisición Bulletproof</h2>
          <p className="section-sub fade-up">
            Tres fases interconectadas que construyen una infraestructura de Meta Ads compatible, escalable y predecible —
            diseñada específicamente para marcas restringidas y de categoría sensible.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              { num: "01", title: "Infraestructura de Cuenta", desc: "Construir la configuración correcta, estructura de activos y secuencia de lanzamiento. La mayoría de las cuentas fallan antes de que corra el primer anuncio porque la base está mal. Nosotros lo corregimos primero.", tag: "Fundación" },
              { num: "02", title: "Mensajería Compliance-First", desc: "Posicionar la oferta sin activar restricciones innecesarias. Esto significa entender exactamente qué marca Meta, qué permite, y cómo comunicar el valor de tu marca dentro de esos límites.", tag: "Creativos & Copy" },
              { num: "03", title: "Escalado de Rendimiento", desc: "Optimizar para ingresos, no métricas de vanidad. Escalar basado en señal real — CPA, ROAS y datos de conversión — con un proceso documentado que mantiene el cumplimiento a medida que aumenta el volumen.", tag: "Escala & Optimiza" },
            ].map(({ num, title, desc, tag }, i) => (
              <div key={num} className={`fade-up ${i > 0 ? `fade-up-delay-${i}` : ""}`} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "2rem", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent-red-2), transparent)" }} />
                <span style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 800, color: "rgba(74,222,128,0.1)", display: "block", lineHeight: 1, marginBottom: "1rem" }}>{num}</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem" }}>{title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1.25rem" }}>{desc}</p>
                <span style={{ display: "inline-block", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent-red-2)", border: "1px solid rgba(74,222,128,0.2)", padding: "0.3rem 0.75rem", borderRadius: 100 }}>{tag}</span>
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
              <p className="section-label fade-up">El Primer Paso</p>
              <h2 className="section-headline fade-up">¿Por qué primero una llamada rápida de 10 minutos?</h2>
              <p className="fade-up" style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "2rem" }}>
                La mayoría de los fundadores no necesitan otra presentación de ventas de 45 minutos. Necesitan una respuesta rápida
                a cuatro preguntas específicas — y la necesitan sin comprometerse a una reunión larga con alguien que acaban de conocer.
              </p>
              <button onClick={openCalendly} className="btn btn-primary fade-up">
                Agendar Llamada Rápida de 10 Minutos
              </button>
              <p className="fade-up" style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
                Sin presentación. Sin pitch. Sin presión.
              </p>
            </div>
            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { n: "01", title: "¿Es Meta viable para este negocio?", desc: "Damos una respuesta directa basada en tu categoría, etapa de ingresos e historial de cuenta — no un vago 'depende'." },
                { n: "02", title: "¿Qué está bloqueando el crecimiento predecible?", desc: "Identificamos el cuello de botella más probable en tu sistema de adquisición actual antes de que comience cualquier compromiso." },
                { n: "03", title: "¿Qué debe cambiar primero?", desc: "Sales de la llamada con un próximo paso claro — no una propuesta, no un pitch deck, solo una acción específica." },
                { n: "04", title: "¿Hay compatibilidad genuina para avanzar?", desc: "Si la compatibilidad es real, discutimos cómo sería un compromiso de trabajo. Si no lo es, lo decimos directamente." },
              ].map(({ n, title, desc }) => (
                <div key={n} style={{ display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1.25rem", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", transition: "border-color 0.2s" }} onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "rgba(74,222,128,0.2)"} onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 800, color: "var(--accent-red-2)", minWidth: 32, lineHeight: 1, marginTop: 2 }}>{n}</span>
                  <div>
                    <strong style={{ fontSize: "0.9rem", color: "var(--text-primary)", display: "block", marginBottom: "0.3rem", fontFamily: "var(--font-display)" }}>{title}</strong>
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
          <p className="section-label fade-up">Preguntas Frecuentes</p>
          <h2 className="section-headline fade-up">Preguntas frecuentes.</h2>
          <div className="fade-up" style={{ maxWidth: 720, marginTop: "2.5rem" }}>
            {[
              { q: "¿Pueden las marcas restringidas realmente escalar en Meta?", a: "Sí — pero solo con la infraestructura correcta. La restricción no es sobre la marca, es sobre el enfoque. Las marcas que construyen estructuras de cuenta compatibles, usan creativos conscientes de políticas y operan con un proceso de lanzamiento documentado pueden y escalan en Meta. La evidencia está en los casos de estudio anteriores." },
              { q: "¿Qué pasa si nuestras cuentas de anuncios fueron restringidas o baneadas antes?", a: "Las restricciones previas son comunes entre las marcas con las que trabajamos. En la mayoría de los casos, el problema fue infraestructura o cumplimiento creativo — no el producto en sí. Evaluamos el historial de la cuenta durante la llamada rápida y damos una visión directa sobre qué es recuperable y qué necesita reconstruirse." },
              { q: "¿Esto es solo para marcas de cannabis?", a: "No. Trabajamos con cualquier marca en una categoría restringida o sensible que requiera estrategia de adquisición consciente del cumplimiento. Esto incluye CBD, vape, dispositivos premium, suplementos, bienestar adulto, accesorios de armas de fuego y otras categorías que enfrentan mayor escrutinio de políticas de Meta." },
              { q: "¿La llamada rápida es en realidad una presentación de ventas?", a: "No. La llamada rápida es un diagnóstico, no un pitch. Son 10 minutos estructurados alrededor de cuatro preguntas específicas: si Meta es viable para tu marca, qué está bloqueando el escalado, qué debe cambiar primero, y si hay compatibilidad genuina para trabajar juntos. Si la compatibilidad es real, discutiremos cómo sería un compromiso de trabajo. Si no lo es, seremos directos sobre eso también." },
              { q: "¿Qué tan rápido podemos saber si los Meta Ads son viables para nuestra marca?", a: "En la mayoría de los casos, podemos dar una evaluación direccional durante la llamada de 10 minutos basada en tu categoría, etapa de ingresos actual e historial de cuenta. Un análisis más detallado — incluyendo auditoría de cuenta y auditoría creativa — puede completarse dentro de los primeros 5–7 días de compromiso." },
              { q: "¿También ayudan con creativos y rendimiento del embudo?", a: "Sí. El cumplimiento creativo, la estrategia de copy y la conversión de landing page son componentes centrales del sistema — no complementos. La infraestructura de cuenta sola no produce resultados si los creativos o el embudo están rotos." },
              { q: "¿Necesitamos un gran presupuesto de gasto en anuncios para comenzar?", a: "Trabajamos con marcas que tienen el presupuesto para probar y escalar correctamente. El número específico depende de la categoría y el objetivo, pero discutimos expectativas de presupuesto realistas durante la llamada rápida. No recomendamos trabajar con clientes cuyo presupuesto no pueda soportar una fase significativa de recopilación de señales." },
            ].map(({ q, a }) => (
              <FaqItem key={q} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="section" style={{ background: "var(--bg-base)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <p className="section-label fade-up">El Operador Detrás del Sistema</p>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "3rem", alignItems: "start", maxWidth: 860 }}>
            <div style={{ width: 220, height: 280, borderRadius: "var(--radius-lg)", overflow: "hidden", flexShrink: 0, position: "relative" }}>
              <img src={opt(SERGIO_HOTEL, 800)} alt="Bulletproof Sergio" loading="lazy" width={400} height={400} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
              <div style={{ position: "absolute", inset: 0, borderRadius: "var(--radius-lg)", border: "1px solid rgba(74,222,128,0.15)", pointerEvents: "none" }} />
            </div>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.4rem" }}>Bulletproof Sergio</h2>
              <p style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent-red-2)", marginBottom: "1.25rem" }}>
                Especialista en Meta Ads para Categorías Restringidas
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem", maxWidth: 520 }}>
                Sergio es un operador de Meta Ads especializado en sistemas de adquisición conscientes del cumplimiento
                para marcas restringidas y de categoría sensible. Su trabajo se enfoca en un problema específico:
                construir infraestructura de generación de demanda predecible y escalable para empresas que los
                compradores de medios genéricos no pueden servir.
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, maxWidth: 520 }}>
                Esto no es una agencia de marketing digital amplia. Es una práctica de operador enfocada
                construida para marcas que necesitan más que compra de medios estándar — específicamente, marcas
                donde el cumplimiento, la estabilidad de la cuenta y la claridad de conversión son requisitos
                no negociables para que cualquier sistema de crecimiento funcione.
              </p>
              <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
                {[
                  { v: "6+", l: "Años en categorías restringidas" },
                  { v: "100+", l: "Marcas servidas" },
                  { v: "8", l: "Países" },
                ].map(({ v, l }) => (
                  <div key={l} style={{ padding: "0.75rem 1.25rem", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
                    <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--accent-red-2)", display: "block" }}>{v}</strong>
                    <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA + BOOKING ─── */}
      <section id="final-cta" className="section" style={{ position: "relative", overflow: "hidden", background: "var(--bg-surface)" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, var(--bg-surface) 0%, rgba(15,15,15,0.85) 50%, var(--bg-surface) 100%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p className="section-label fade-up" style={{ justifyContent: "center", display: "flex" }}>Agenda Tu Llamada Rápida de 10 Minutos</p>
            <h2 className="section-headline fade-up" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", maxWidth: 600, margin: "0 auto 1rem" }}>
              Elige un horario que te funcione.
            </h2>
            <p className="fade-up" style={{ fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: 480, margin: "0 auto" }}>
              10 minutos. Sin pitch. Sin presión. Solo una conversación directa sobre si esto es el fit correcto.
            </p>
          </div>
          <div className="fade-up" style={{ maxWidth: 900, margin: "0 auto", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--border)" }}>
            <iframe
              src="https://api.leadconnectorhq.com/widget/booking/KxVLud1w4cbTPGgJZcgu"
              style={{ width: "100%", border: "none", minHeight: 700, display: "block", background: "#fff" }}
              scrolling="no"
              id="KxVLud1w4cbTPGgJZcgu_es_booking"
            />
          </div>
          <p className="fade-up" style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1.25rem" }}>
            Para marcas ya en movimiento. No para principiantes. No para quienes buscan asesoría gratuita.
          </p>
        </div>
      </section>

      {/* ─── APPLY SECTION ─── */}
      <section className="section" style={{ background: "var(--bg-base)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
            <div>
              <p className="section-label fade-up">Solicitar Acceso</p>
              <h2 className="section-headline fade-up">¿Listo para construir el sistema?</h2>
              <p className="section-sub fade-up">
                Completa el formulario de calificación de 3 pasos. Si hay compatibilidad, agendaremos
                tu llamada rápida de 10 minutos.
              </p>
              <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "2rem" }}>
                {[
                  { icon: "✓", text: "Evaluación directa — sin rodeos" },
                  { icon: "✓", text: "Sin presentación de ventas de 45 minutos" },
                  { icon: "✓", text: "Respuesta dentro de 24 horas hábiles" },
                ].map(({ icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--accent-red-2)", fontWeight: 700 }}>{icon}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
            <QualificationFormEs />
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "var(--bg-base)", borderTop: "1px solid var(--border)", padding: "3rem 0 2rem" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "2rem", marginBottom: "2rem" }}>
            <div>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 800, letterSpacing: "0.04em", color: "var(--text-primary)", display: "block", marginBottom: "0.5rem" }}>
                Bulletproof<span style={{ color: "var(--accent-red-2)" }}>Sergio</span>
              </span>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", maxWidth: 280, lineHeight: 1.6 }}>
                Sistemas de adquisición de Meta Ads compatibles para marcas restringidas y de categoría sensible.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-end" }}>
              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                {[
                  { label: "El Problema", id: "problem" },
                  { label: "Resultados", id: "results" },
                  { label: "El Sistema", id: "system" },
                  { label: "FAQ", id: "faq" },
                  { label: "Agendar Llamada", id: "apply" },
                ].map(({ label, id }) => (
                  <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", fontSize: "0.82rem", color: "var(--text-muted)", cursor: "pointer", transition: "color 0.2s", padding: 0 }} onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"} onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"}>
                    {label}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <a href="https://www.instagram.com/bulletproof.sergio/" target="_blank" rel="noopener noreferrer" style={{ width: 36, height: 36, borderRadius: "var(--radius-md)", background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 0.2s" }} onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)"} onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="var(--text-muted)" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="var(--text-muted)" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1" fill="var(--text-muted)"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>© 2026 Bulletproof Sergio. Todos los derechos reservados.</span>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {["Política de Privacidad", "Términos de Servicio"].map((t) => (
                <a key={t} href="#" style={{ fontSize: "0.75rem", color: "var(--text-muted)", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"} onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"}>{t}</a>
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
