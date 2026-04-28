/*
 * THANK YOU / POST-BOOKING PAGE — BULLETPROOF SERGIO
 * Purpose: Confirmation after call is booked. No calendar here.
 * Content: Confirmation message, check email/SMS, nutrition video, what to expect, case studies
 * Design: Dark premium, red accent, Suits/Godfather authority aesthetic
 */

import { useEffect, useState } from "react";
import { Link } from "wouter";

const INSTAGRAM_URL = "https://www.instagram.com/bulletproof.sergio/";
// Nutrition / prep video — update this YouTube ID when you have the real one
const PREP_VIDEO_ID = "nRcxs13Z8m4";

const CASE_STUDIES = [
  {
    niche: "THCA / Cannabis",
    headline: "$0 → $84K/month in 90 days",
    detail: "Completely banned from Meta. We rebuilt the entire account infrastructure, creative compliance layer, and funnel. Account live in 7 days. 6.1x ROAS from the first campaign.",
    metrics: [{ v: "6.1x", l: "ROAS" }, { v: "7 days", l: "To First Sale" }, { v: "$84K", l: "Monthly Revenue" }],
  },
  {
    niche: "Premium Vape / Retail",
    headline: "13x ROAS in 30 days",
    detail: "Repeated Meta rejections and sudden shutdowns. No predictable sales flow. We solved the compliance layer and launched a compliant acquisition system. 96 sales in the first 30 days.",
    metrics: [{ v: "13x", l: "ROAS" }, { v: "96", l: "Sales in 30 Days" }, { v: "$15K+", l: "Revenue Tracked" }],
  },
  {
    niche: "CBD / E-Commerce",
    headline: "$22K → $97K/month in 120 days",
    detail: "Generic agency had burned budget with non-compliant creative for six months. We rebuilt the creative strategy, account structure, and funnel. Revenue more than 4x in four months.",
    metrics: [{ v: "4.2x", l: "ROAS" }, { v: "$22K→$97K", l: "Monthly Revenue" }, { v: "120 days", l: "Timeline" }],
  },
  {
    niche: "Kratom / Supplements",
    headline: "3.9x ROAS, 0 account flags",
    detail: "Account had been flagged twice. Creative was triggering Meta policy violations. No predictable lead flow. We rebuilt the creative compliance framework and account structure from scratch.",
    metrics: [{ v: "3.9x", l: "ROAS" }, { v: "+62%", l: "Revenue Impact" }, { v: "90 days", l: "Timeline" }],
  },
];

export default function ThankYou() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTimeout(() => setMounted(true), 100);

  }, []);

  const accent = "var(--accent-red-2)";
  const border = "var(--border)";
  const card = "var(--bg-card)";

  return (
    <div style={{ background: "var(--bg-base)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>

      {/* ─── HEADER ─── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(8,8,8,0.92)", backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${border}`,
        padding: "1rem 1.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <Link href="/" style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, letterSpacing: "0.04em", color: "var(--text-primary)", textDecoration: "none" }}>
          Bulletproof<span style={{ color: accent }}>Sergio</span>
        </Link>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "none" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
          </svg>
          @bulletproof.sergio
        </a>
      </header>

      {/* ─── HERO CONFIRMATION ─── */}
      <section style={{
        padding: "4rem 1.5rem 3rem", textAlign: "center",
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.6s ease",
      }}>
        {/* Check icon */}
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 1.5rem",
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <p style={{ fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: accent, marginBottom: "0.75rem" }}>
          Call Confirmed — You're Locked In
        </p>

        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 5vw, 3rem)",
          fontWeight: 800, color: "var(--text-primary)",
          lineHeight: 1.1, maxWidth: 700, margin: "0 auto 1rem",
        }}>
          Your call is booked.<br />
          <span style={{ color: accent }}>Here's what to do right now.</span>
        </h1>

        <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: 520, margin: "0 auto" }}>
          You'll receive a confirmation email and an SMS shortly. Do these 3 things before the call so we can make the most of our 10 minutes together.
        </p>
      </section>

      {/* ─── 3 ACTIONS ─── */}
      <section style={{ padding: "0 1.5rem 3rem", maxWidth: 760, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem",
        }}>
          {[
            {
              n: "01",
              icon: "✉️",
              title: "Check your email",
              desc: "A confirmation with the call details is on its way. Check your promotions or spam folder if you don't see it in 5 minutes.",
            },
            {
              n: "02",
              icon: "📱",
              title: "Check your SMS",
              desc: "You'll also receive a text message with the call link and reminder. Make sure your phone number is correct.",
            },
            {
              n: "03",
              icon: "📅",
              title: "Add it to your calendar",
              desc: "Accept the calendar invite so you don't miss it. We start on time — no rescheduling needed.",
            },
          ].map(({ n, icon, title, desc }) => (
            <div key={n} style={{
              background: card, border: `1px solid ${border}`,
              borderRadius: "var(--radius-lg)", padding: "1.5rem",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${accent}, transparent)` }} />
              <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{icon}</div>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: accent, marginBottom: "0.4rem", fontWeight: 600 }}>Step {n}</p>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.5rem" }}>{title}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── PREP VIDEO ─── */}
      <section style={{
        padding: "3rem 1.5rem 4rem",
        background: "var(--bg-surface)",
        borderTop: `1px solid ${border}`,
        borderBottom: `1px solid ${border}`,
      }}>
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: accent, marginBottom: "0.5rem" }}>
            Before Your Call
          </p>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 800, color: "var(--text-primary)",
            marginBottom: "0.75rem", lineHeight: 1.2,
          }}>
            Watch this 10-minute video first.
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.75, maxWidth: 540, margin: "0 auto 2rem" }}>
            This video explains exactly how our system works and what we'll cover on the call.
            Watching it now will make your call 3x more productive — and help you come prepared with the right questions.
          </p>
          <div style={{
            borderRadius: "var(--radius-lg)", overflow: "hidden",
            border: `1px solid ${border}`, aspectRatio: "16/9",
            background: "#000", maxWidth: 780, margin: "0 auto",
          }}>
            <iframe
              src={`https://www.youtube.com/embed/${PREP_VIDEO_ID}?rel=0`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", height: "100%", border: "none", display: "block" }}
              title="Bulletproof Sergio — How the System Works"
            />
          </div>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1rem" }}>
            Then scroll down to see what to expect on the call.
          </p>
        </div>
      </section>

      {/* ─── WHAT TO EXPECT ─── */}
      <section style={{ padding: "3.5rem 1.5rem 4rem", maxWidth: 760, margin: "0 auto" }}>
        <p style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: accent, marginBottom: "0.5rem" }}>
          What Happens on the Call
        </p>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.4rem, 3vw, 2rem)",
          fontWeight: 800, color: "var(--text-primary)",
          marginBottom: "2rem", lineHeight: 1.2,
        }}>
          10 minutes. No pitch. Just clarity.
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {[
            { t: "We review your current situation", d: "Where you are now — revenue, ad account status, what's been tried, what's broken." },
            { t: "We identify the exact bottleneck", d: "Most restricted brands have the same 2-3 problems. We'll tell you exactly which one is holding you back." },
            { t: "We tell you if we can help", d: "We only work with brands we can actually move the needle for. If we're not the right fit, we'll tell you directly." },
            { t: "If it's a fit — we map the next step", d: "No pressure. No 90-minute sales call. Just a clear path forward if the numbers make sense." },
          ].map(({ t, d }, i) => (
            <div key={i} style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
              <span style={{
                fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 800,
                color: accent, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
                borderRadius: "50%", width: 30, height: 30,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, marginTop: 2,
              }}>
                {i + 1}
              </span>
              <div>
                <strong style={{ fontSize: "0.95rem", color: "var(--text-primary)", display: "block", marginBottom: "0.2rem", fontFamily: "var(--font-display)" }}>{t}</strong>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── WHILE YOU WAIT: CASE STUDIES ─── */}
      <section style={{
        padding: "3rem 1.5rem 4rem",
        background: "var(--bg-surface)",
        borderTop: `1px solid ${border}`,
      }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: accent, marginBottom: "0.5rem" }}>
            While You Wait
          </p>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700, color: "var(--text-primary)",
            marginBottom: "0.75rem",
          }}>
            What happens when the system works
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.7, maxWidth: 560, marginBottom: "2.5rem" }}>
            These are real results from brands in restricted categories that went through the same process you just initiated.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {CASE_STUDIES.map(({ niche, headline, detail, metrics }) => (
              <div key={niche} style={{
                background: card, border: `1px solid ${border}`,
                borderRadius: "var(--radius-lg)", padding: "1.75rem",
                position: "relative", overflow: "hidden",
                display: "flex", flexDirection: "column",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${accent}, transparent)` }} />
                <p style={{ fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: accent, fontWeight: 500, marginBottom: "0.6rem" }}>{niche}</p>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem", lineHeight: 1.3 }}>{headline}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "1.25rem", flex: 1 }}>{detail}</p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "0.75rem", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius-md)" }}>
                  {metrics.map(({ v, l }) => (
                    <div key={l}>
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: accent, display: "block" }}>{v}</strong>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INSTAGRAM CTA ─── */}
      <section style={{ padding: "3rem 1.5rem 4rem", textAlign: "center", borderTop: `1px solid ${border}` }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "1rem" }}>Stay Connected</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem" }}>
            Follow for daily insights on restricted brand growth
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Compliance strategies, case studies, and behind-the-scenes on building acquisition systems for restricted categories.
          </p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: "0.75rem",
            background: card, border: `1px solid ${border}`,
            borderRadius: "var(--radius-lg)", padding: "1rem 2rem",
            color: "var(--text-primary)", fontFamily: "var(--font-display)",
            fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.04em",
            textDecoration: "none", transition: "all 0.2s",
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke={accent} strokeWidth="2"/>
              <circle cx="12" cy="12" r="4" stroke={accent} strokeWidth="2"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill={accent}/>
            </svg>
            @bulletproof.sergio
            <span style={{ color: accent, fontSize: "0.8rem" }}>→</span>
          </a>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1.5rem" }}>4,600+ founders and operators already following</p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ borderTop: `1px solid ${border}`, padding: "2rem 1.5rem", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <Link href="/" style={{ fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "none" }}>
            ← Back to Homepage
          </Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
            style={{ fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "none" }}>
            Instagram
          </a>
        </div>
        <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>© 2026 Bulletproof Sergio. All rights reserved.</p>
      </footer>
    </div>
  );
}
