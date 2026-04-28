/*
 * SOCIAL PROOF POPUP — BULLETPROOF SERGIO
 * Design: Premium dark notification, elegant, authority-grade
 * Names: ~75% American, ~10% Latino, ~10% Korean, ~5% MENA (2 names only)
 * Locations: US cities only
 */

import { useEffect, useState, useCallback } from "react";

type Notification = {
  name: string;
  location: string;
  action: string;
  time: string;
  initials: string;
  color: string;
};

const NOTIFICATIONS: Notification[] = [
  // ── American (75%) ──────────────────────────────────────────────────────────
  { name: "James R.",       location: "New York, NY",       action: "just booked a quick call",   time: "2 min ago",  initials: "JR", color: "#ef4444" },
  { name: "Michael T.",     location: "Los Angeles, CA",    action: "submitted an application",   time: "4 min ago",  initials: "MT", color: "#ef4444" },
  { name: "David W.",       location: "Chicago, IL",        action: "just booked a quick call",   time: "7 min ago",  initials: "DW", color: "#ef4444" },
  { name: "Christopher M.", location: "Houston, TX",        action: "submitted an application",   time: "11 min ago", initials: "CM", color: "#ef4444" },
  { name: "Andrew K.",      location: "Miami, FL",          action: "just booked a quick call",   time: "14 min ago", initials: "AK", color: "#ef4444" },
  { name: "Brandon S.",     location: "Dallas, TX",         action: "submitted an application",   time: "18 min ago", initials: "BS", color: "#ef4444" },
  { name: "Tyler H.",       location: "Phoenix, AZ",        action: "just booked a quick call",   time: "22 min ago", initials: "TH", color: "#ef4444" },
  { name: "Nathan C.",      location: "Seattle, WA",        action: "submitted an application",   time: "26 min ago", initials: "NC", color: "#ef4444" },
  { name: "Ryan P.",        location: "Atlanta, GA",        action: "just booked a quick call",   time: "31 min ago", initials: "RP", color: "#ef4444" },
  { name: "Justin L.",      location: "Las Vegas, NV",      action: "submitted an application",   time: "35 min ago", initials: "JL", color: "#ef4444" },
  { name: "Kevin B.",       location: "Denver, CO",         action: "just booked a quick call",   time: "39 min ago", initials: "KB", color: "#ef4444" },
  { name: "Ethan F.",       location: "Boston, MA",         action: "submitted an application",   time: "43 min ago", initials: "EF", color: "#ef4444" },
  { name: "Logan D.",       location: "San Diego, CA",      action: "just booked a quick call",   time: "47 min ago", initials: "LD", color: "#ef4444" },
  { name: "Derek O.",       location: "Nashville, TN",      action: "submitted an application",   time: "52 min ago", initials: "DO", color: "#ef4444" },
  { name: "Marcus J.",      location: "Charlotte, NC",      action: "just booked a quick call",   time: "58 min ago", initials: "MJ", color: "#ef4444" },
  { name: "Jake W.",        location: "Austin, TX",         action: "submitted an application",   time: "5 min ago",  initials: "JW", color: "#ef4444" },
  { name: "Connor B.",      location: "Portland, OR",       action: "just booked a quick call",   time: "9 min ago",  initials: "CB", color: "#ef4444" },
  { name: "Austin R.",      location: "San Antonio, TX",    action: "submitted an application",   time: "20 min ago", initials: "AR", color: "#ef4444" },
  { name: "Trevor N.",      location: "Tampa, FL",          action: "just booked a quick call",   time: "24 min ago", initials: "TN", color: "#ef4444" },
  { name: "Cody M.",        location: "Sacramento, CA",     action: "submitted an application",   time: "29 min ago", initials: "CM", color: "#ef4444" },
  { name: "Zach H.",        location: "Minneapolis, MN",    action: "just booked a quick call",   time: "44 min ago", initials: "ZH", color: "#ef4444" },
  { name: "Dylan K.",       location: "Columbus, OH",       action: "submitted an application",   time: "50 min ago", initials: "DK", color: "#ef4444" },
  { name: "Blake T.",       location: "Kansas City, MO",    action: "just booked a quick call",   time: "1h ago",     initials: "BT", color: "#ef4444" },
  // ── Latino (10%) ────────────────────────────────────────────────────────────
  { name: "Carlos V.",      location: "Miami, FL",          action: "just booked a quick call",   time: "8 min ago",  initials: "CV", color: "#ef4444" },
  { name: "Diego R.",       location: "Los Angeles, CA",    action: "submitted an application",   time: "33 min ago", initials: "DR", color: "#ef4444" },
  { name: "Miguel A.",      location: "Houston, TX",        action: "just booked a quick call",   time: "49 min ago", initials: "MA", color: "#ef4444" },
  // ── Korean (10%) ────────────────────────────────────────────────────────────
  { name: "Ji-Woo K.",      location: "Los Angeles, CA",    action: "just booked a quick call",   time: "13 min ago", initials: "JK", color: "#ef4444" },
  { name: "Min-Jun P.",     location: "New York, NY",       action: "submitted an application",   time: "37 min ago", initials: "MP", color: "#ef4444" },
  { name: "Seo-Yeon L.",    location: "San Francisco, CA",  action: "just booked a quick call",   time: "53 min ago", initials: "SL", color: "#ef4444" },
  // ── MENA (≈5% — 2 names only) ───────────────────────────────────────────────
  { name: "Omar H.",        location: "Chicago, IL",        action: "just booked a quick call",   time: "17 min ago", initials: "OH", color: "#ef4444" },
  { name: "Khalid M.",      location: "New York, NY",       action: "submitted an application",   time: "1h ago",     initials: "KM", color: "#ef4444" },
];

// Shuffle array
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function SocialProofPopup() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<Notification | null>(null);
  const [queue, setQueue] = useState<Notification[]>([]);
  const [exiting, setExiting] = useState(false);

  // Initialize shuffled queue
  useEffect(() => {
    setQueue(shuffle(NOTIFICATIONS));
  }, []);

  const showNext = useCallback(() => {
    setQueue((q) => {
      if (q.length === 0) return shuffle(NOTIFICATIONS);
      const [next, ...rest] = q;
      setCurrent(next);
      setVisible(true);
      setExiting(false);
      return rest;
    });
  }, []);

  useEffect(() => {
    if (queue.length === 0) return;

    // First show after 4 seconds
    const initialDelay = setTimeout(() => {
      showNext();
    }, 4000);

    return () => clearTimeout(initialDelay);
  }, [queue.length > 0 ? "ready" : "waiting"]); // eslint-disable-line

  useEffect(() => {
    if (!visible) return;

    // Hide after 5 seconds
    const hideTimer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        setCurrent(null);
        // Show next after 8-14 seconds
        const nextDelay = 8000 + Math.random() * 6000;
        setTimeout(() => showNext(), nextDelay);
      }, 500);
    }, 5000);

    return () => clearTimeout(hideTimer);
  }, [visible, showNext]);

  if (!current) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "1.5rem",
        zIndex: 9999,
        maxWidth: 340,
        width: "calc(100vw - 3rem)",
        transform: visible && !exiting
          ? "translateY(0) scale(1)"
          : "translateY(20px) scale(0.97)",
        opacity: visible && !exiting ? 1 : 0,
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div
        style={{
          background: "rgba(14, 14, 14, 0.96)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 12,
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          backdropFilter: "blur(20px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(74,222,128,0.08)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Green left accent */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 3,
            background: "linear-gradient(180deg, #4ade80, #22c55e)",
            borderRadius: "12px 0 0 12px",
          }}
        />

        {/* Avatar */}
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: `${current.color}18`,
            border: `1.5px solid ${current.color}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontFamily: "'Syne', sans-serif",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: current.color,
            letterSpacing: "0.04em",
          }}
        >
          {current.initials}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 700,
                color: "#f2f2f2",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {current.name}
            </span>
            {/* Live dot */}
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#ef4444",
                flexShrink: 0,
                animation: "pulse-dot 2s infinite",
              }}
            />
          </div>
          <p
            style={{
              fontSize: "0.78rem",
              color: "#a8a8a8",
              margin: 0,
              lineHeight: 1.4,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {current.action}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginTop: 4,
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#5a5a5a"/>
            </svg>
            <span style={{ fontSize: "0.7rem", color: "#5a5a5a" }}>{current.location}</span>
            <span style={{ fontSize: "0.7rem", color: "#3a3a3a" }}>·</span>
            <span style={{ fontSize: "0.7rem", color: "#5a5a5a" }}>{current.time}</span>
          </div>
        </div>

        {/* Close */}
        <button
          onClick={() => {
            setExiting(true);
            setTimeout(() => { setVisible(false); setCurrent(null); }, 400);
          }}
          style={{
            background: "none",
            border: "none",
            color: "#3a3a3a",
            cursor: "pointer",
            padding: 4,
            flexShrink: 0,
            lineHeight: 1,
            fontSize: "1rem",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#a8a8a8")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3a3a")}
        >
          ✕
        </button>
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}
