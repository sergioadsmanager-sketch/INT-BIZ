import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Listens for LeadConnector booking widget postMessage events and redirects
 * to /thank-you once an appointment is successfully booked.
 */
export default function useBookingRedirect(onBeforeRedirect?: () => void) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      const origin = typeof event.origin === "string" ? event.origin : "";
      if (
        !origin.includes("leadconnectorhq.com") &&
        !origin.includes("msgsndr.com")
      ) {
        return;
      }

      const raw = typeof event.data === "string" ? event.data : JSON.stringify(event.data ?? "");
      const msg = raw.toLowerCase();

      const isBooked =
        msg.includes("booking_completed") ||
        msg.includes("calendar_booking_completed") ||
        msg.includes("appointment_booked") ||
        msg.includes("appointment.booked") ||
        (msg.includes("booking") && msg.includes("completed")) ||
        (msg.includes("appointment") && (msg.includes("booked") || msg.includes("scheduled")));

      if (!isBooked) return;

      if (typeof window !== "undefined" && window.fbq) {
        window.fbq("track", "Schedule");
      }

      onBeforeRedirect?.();
      setLocation("/thank-you");
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [onBeforeRedirect, setLocation]);
}
