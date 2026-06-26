import React from "react";

interface EventRecord {
  sys_id: string;
  event_name: string;
  description: string;
  capacity: string;
  enrollment_start: string;
  enrollment_end: string;
  event_date: string;
  is_fitness_class: string;
}

interface EventsViewProps {
  onNavigate: (view: string) => void;
}

export default function EventsView({ onNavigate }: EventsViewProps) {
  const [events, setEvents] = React.useState<EventRecord[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch(
      `/api/now/table/x_snc_social_club_event?sysparm_query=status=published&sysparm_display_value=true&sysparm_fields=sys_id,event_name,description,capacity,enrollment_start,enrollment_end,event_date,is_fitness_class`,
      {
        headers: {
          Accept: "application/json",
          "X-UserToken": (window as any).g_ck || "",
        },
      }
    )
      .then((r) => r.json())
      .then((json) => {
        const results: EventRecord[] = json.result || [];
        const today = new Date().toISOString().split("T")[0];
        const filtered = results.filter((ev) => {
          if (!ev.enrollment_end) return true;
          return ev.enrollment_end >= today;
        });
        setEvents(filtered);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function handleRegister(eventId: string) {
    // Store the event registration catalog item ID + event ref for pre-fill
    sessionStorage.setItem("scis_open_catalog_item", "e5f156573184401088e12eabb881c0a5");
    sessionStorage.setItem("scis_prefill_event", eventId);
    onNavigate("services");
  }

  function formatDate(dateStr: string): { day: string; month: string } {
    if (!dateStr) return { day: "—", month: "" };
    const d = new Date(dateStr + "T00:00:00");
    return {
      day: d.getDate().toString(),
      month: d.toLocaleString("en", { month: "short" }).toUpperCase(),
    };
  }

  function truncate(text: string, maxLen: number): string {
    if (!text) return "";
    return text.length > maxLen ? text.slice(0, maxLen) + "…" : text;
  }

  if (loading) {
    return <p style={{ textAlign: "center", color: "var(--scis-text-secondary)" }}>Loading events...</p>;
  }

  if (events.length === 0) {
    return (
      <section className="portal-empty">
        <div className="portal-empty__icon">🎈</div>
        <h2 className="portal-empty__title">No upcoming events right now</h2>
        <p className="portal-empty__text">Check back soon — new events are added regularly!</p>
      </section>
    );
  }

  return (
    <section className="portal-events">
      {events.map((ev) => {
        const isFitness = ev.is_fitness_class === "true" || ev.is_fitness_class === "Yes";
        const dateInfo = formatDate(ev.event_date);

        return (
          <div
            key={ev.sys_id}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "16px",
              padding: "16px 20px",
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                flexShrink: 0,
                width: "52px",
                height: "52px",
                borderRadius: "8px",
                background: "#034AE8",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ display: "block", fontSize: "1.25rem", fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>
                {dateInfo.day}
              </span>
              <span style={{ display: "block", fontSize: "0.65rem", fontWeight: 600, textTransform: "uppercase", color: "#fff", lineHeight: 1.2 }}>
                {dateInfo.month}
              </span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, color: "#1a1a1a" }}>
                {isFitness ? "🏋️ " : "🎉 "}
                {ev.event_name}
              </h3>
              <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "#555" }}>
                {truncate(ev.description, 120)}
              </p>
              <div style={{ marginTop: "4px", fontSize: "0.78rem", color: "#888" }}>
                {ev.capacity && <span>👥 Capacity: {ev.capacity}</span>}
              </div>
            </div>
            <div style={{ flexShrink: 0 }}>
              <button
                className="portal-btn"
                onClick={() => handleRegister(ev.sys_id)}
                type="button"
                style={{
                  padding: "8px 18px",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "#fff",
                  background: "#034AE8",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Register →
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
