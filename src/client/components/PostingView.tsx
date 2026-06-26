import React, { useEffect, useState } from "react";

interface PostingResult {
  success: boolean;
  count?: number;
  totalAmount?: number;
  postingLogSysId?: string;
  error?: string;
}

interface PostingLogRecord {
  sys_id: string;
  number: string;
  post_date: string;
  post_id: string;
  filename: string;
  total_count: number;
  total_amount: number;
  status: string;
  posted_by: string;
}

interface EventOption {
  sys_id: string;
  event_name: string;
}

type ActiveForm = "subscriptions" | "gymnasium" | "event" | null;

const API_BASE = "/api/x_snc_social_club/scis_posting";

function getToken(): string {
  return (window as any).g_ck || "";
}

async function apiPost(path: string, body: Record<string, any>): Promise<any> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-UserToken": getToken()
    },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  // Platform wraps in { result: {...} } — unwrap
  if (data && data.result !== undefined) return data.result;
  // Error format: { error: { message: "..." } }
  if (data && data.error) return { success: false, error: data.error.message || JSON.stringify(data.error) };
  return data;
}

async function apiGet(path: string): Promise<any> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "GET",
    headers: {
      "X-UserToken": getToken()
    }
  });
  return res.json();
}

async function fetchEvents(): Promise<EventOption[]> {
  const res = await fetch(
    "/api/now/table/x_snc_social_club_event?sysparm_query=status=published&sysparm_fields=sys_id,event_name&sysparm_limit=50",
    { headers: { "X-UserToken": getToken(), Accept: "application/json" } }
  );
  const data = await res.json();
  return (data.result || []).map((r: any) => ({
    sys_id: r.sys_id,
    event_name: r.event_name
  }));
}

function todayStr(): string {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

// Styles
const styles: Record<string, React.CSSProperties> = {
  container: { padding: "24px 32px" },
  sectionTitle: { fontSize: "20px", fontWeight: 600, marginBottom: "16px", color: "rgb(var(--now-color--neutral-21, 22,27,33))" },
  cardsRow: { display: "flex", gap: "16px", marginBottom: "32px", flexWrap: "wrap" },
  card: {
    flex: "1 1 280px",
    background: "rgb(var(--now-color--background-primary, 255,255,255))",
    border: "1px solid rgb(var(--now-color--divider-secondary, 218,222,227))",
    borderRadius: "8px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  cardTitle: { fontSize: "16px", fontWeight: 600, margin: 0 },
  cardDesc: { fontSize: "13px", color: "rgb(var(--now-color--neutral-14, 108,115,125))", margin: 0 },
  btn: {
    display: "inline-block",
    padding: "8px 16px",
    fontSize: "13px",
    fontWeight: 500,
    color: "#fff",
    background: "rgb(var(--now-actionable--primary--background-color, 0,128,163))",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    textAlign: "center"
  },
  btnDisabled: { opacity: 0.6, cursor: "not-allowed" },
  formRow: { display: "flex", gap: "8px", alignItems: "center", marginTop: "8px" },
  input: {
    padding: "6px 10px",
    fontSize: "13px",
    border: "1px solid rgb(var(--now-color--divider-secondary, 218,222,227))",
    borderRadius: "4px",
    background: "rgb(var(--now-color--background-primary, 255,255,255))"
  },
  select: {
    padding: "6px 10px",
    fontSize: "13px",
    border: "1px solid rgb(var(--now-color--divider-secondary, 218,222,227))",
    borderRadius: "4px",
    background: "rgb(var(--now-color--background-primary, 255,255,255))"
  },
  bannerSuccess: {
    padding: "12px 16px",
    marginBottom: "16px",
    borderRadius: "6px",
    background: "rgb(var(--now-color--alert-positive-2, 220,245,230))",
    border: "1px solid rgb(var(--now-color--alert-positive-1, 75,185,120))",
    fontSize: "13px"
  },
  bannerError: {
    padding: "12px 16px",
    marginBottom: "16px",
    borderRadius: "6px",
    background: "rgb(var(--now-color--alert-critical-2, 255,228,228))",
    border: "1px solid rgb(var(--now-color--alert-critical-1, 220,53,69))",
    fontSize: "13px"
  },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "13px" },
  th: {
    textAlign: "left",
    padding: "10px 12px",
    borderBottom: "2px solid rgb(var(--now-color--divider-secondary, 218,222,227))",
    fontWeight: 600,
    color: "rgb(var(--now-color--neutral-14, 108,115,125))",
    whiteSpace: "nowrap"
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid rgb(var(--now-color--divider-tertiary, 237,239,241))"
  },
  statusBadge: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: "10px",
    fontSize: "11px",
    fontWeight: 600,
    textTransform: "uppercase"
  }
};

export default function PostingView() {
  const [activeForm, setActiveForm] = useState<ActiveForm>(null);
  const [postDate, setPostDate] = useState(todayStr());
  const [location, setLocation] = useState("hv");
  const [eventSysId, setEventSysId] = useState("");
  const [events, setEvents] = useState<EventOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PostingResult | null>(null);
  const [history, setHistory] = useState<PostingLogRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  useEffect(() => {
    loadHistory();
    fetchEvents().then(setEvents);
  }, []);

  async function loadHistory() {
    setHistoryLoading(true);
    try {
      const data = await apiGet("/history");
      // Handle nested response: platform wraps in result, so could be data.result (array) or data.result.result (if double-wrapped)
      const raw = data.result;
      const arr = Array.isArray(raw) ? raw : (Array.isArray(raw?.result) ? raw.result : []);
      setHistory(arr);
    } catch {
      setHistory([]);
    }
    setHistoryLoading(false);
  }

  async function handleSubmit() {
    setLoading(true);
    setResult(null);
    try {
      let payload: any;
      if (activeForm === "subscriptions") {
        payload = await apiPost("/post/subscriptions", { post_date: postDate });
      } else if (activeForm === "gymnasium") {
        payload = await apiPost("/post/gymnasium", { post_date: postDate, location });
      } else if (activeForm === "event") {
        payload = await apiPost("/post/event", { post_date: postDate, event_sys_id: eventSysId });
      }
      setResult(payload || { success: false, error: "No response from server" });
      loadHistory();
    } catch (e: any) {
      setResult({ success: false, error: e.message || "Request failed" });
    }
    setLoading(false);
  }

  function handleCardClick(form: ActiveForm) {
    if (activeForm === form) {
      setActiveForm(null);
    } else {
      setActiveForm(form);
      setResult(null);
    }
  }

  function getStatusColor(status: string): React.CSSProperties {
    if (status === "complete" || status === "posted") {
      return { background: "rgb(var(--now-color--alert-positive-2, 220,245,230))", color: "rgb(var(--now-color--alert-positive-0, 30,130,76))" };
    }
    if (status === "error" || status === "failed") {
      return { background: "rgb(var(--now-color--alert-critical-2, 255,228,228))", color: "rgb(var(--now-color--alert-critical-0, 180,30,40))" };
    }
    return { background: "rgb(var(--now-color--neutral-3, 237,239,241))", color: "rgb(var(--now-color--neutral-14, 108,115,125))" };
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Posting Engine</h2>

      {result && result.success && (
        <div style={styles.bannerSuccess}>
          {(result.count || 0) > 0
            ? `✓ Posting complete — ${result.count} records, total $${((result.totalAmount || 0)).toLocaleString(undefined, { minimumFractionDigits: 2 })}`
            : "✓ Posting run complete — 0 eligible records found. Members may already be paid through this period, or no confirmed applications exist for this event."
          }
        </div>
      )}
      {result && !result.success && (
        <div style={styles.bannerError}>
          ✗ Posting failed{result.error ? `: ${result.error}` : ""}
        </div>
      )}

      <div style={styles.cardsRow}>
        {/* Subscriptions Card */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>📋 Post Subscriptions</h3>
          <p style={styles.cardDesc}>Run monthly subscription posting for all active members.</p>
          <button
            style={styles.btn}
            onClick={() => handleCardClick("subscriptions")}
          >
            {activeForm === "subscriptions" ? "Cancel" : "Run Posting"}
          </button>
          {activeForm === "subscriptions" && (
            <div style={styles.formRow}>
              <label style={{ fontSize: "13px" }}>Post Date:</label>
              <input
                type="date"
                style={styles.input}
                value={postDate}
                onChange={(e) => setPostDate(e.target.value)}
              />
              <button
                style={{ ...styles.btn, ...(loading ? styles.btnDisabled : {}) }}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          )}
        </div>

        {/* Gymnasium Card */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🏋️ Post Gymnasium</h3>
          <p style={styles.cardDesc}>Run gymnasium fee posting for a specific location.</p>
          <button
            style={styles.btn}
            onClick={() => handleCardClick("gymnasium")}
          >
            {activeForm === "gymnasium" ? "Cancel" : "Run Posting"}
          </button>
          {activeForm === "gymnasium" && (
            <div style={styles.formRow}>
              <label style={{ fontSize: "13px" }}>Post Date:</label>
              <input
                type="date"
                style={styles.input}
                value={postDate}
                onChange={(e) => setPostDate(e.target.value)}
              />
              <label style={{ fontSize: "13px", marginLeft: "8px" }}>Location:</label>
              <select
                style={styles.select}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="hv">Happy Valley</option>
                <option value="st">Sha Tin</option>
              </select>
              <button
                style={{ ...styles.btn, ...(loading ? styles.btnDisabled : {}) }}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          )}
        </div>

        {/* Event Card */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🎫 Post Event</h3>
          <p style={styles.cardDesc}>Post application fees for a specific event.</p>
          <button
            style={styles.btn}
            onClick={() => handleCardClick("event")}
          >
            {activeForm === "event" ? "Cancel" : "Run Posting"}
          </button>
          {activeForm === "event" && (
            <div style={styles.formRow}>
              <label style={{ fontSize: "13px" }}>Post Date:</label>
              <input
                type="date"
                style={styles.input}
                value={postDate}
                onChange={(e) => setPostDate(e.target.value)}
              />
              <label style={{ fontSize: "13px", marginLeft: "8px" }}>Event:</label>
              <select
                style={styles.select}
                value={eventSysId}
                onChange={(e) => setEventSysId(e.target.value)}
              >
                <option value="">— Select Event —</option>
                {events.map((ev) => (
                  <option key={ev.sys_id} value={ev.sys_id}>{ev.event_name}</option>
                ))}
              </select>
              <button
                style={{ ...styles.btn, ...(loading || !eventSysId ? styles.btnDisabled : {}) }}
                onClick={handleSubmit}
                disabled={loading || !eventSysId}
              >
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Posting History */}
      <h2 style={styles.sectionTitle}>Posting History</h2>
      {historyLoading ? (
        <p style={{ fontSize: "13px", color: "rgb(var(--now-color--neutral-14, 108,115,125))" }}>Loading...</p>
      ) : history.length === 0 ? (
        <p style={{ fontSize: "13px", color: "rgb(var(--now-color--neutral-14, 108,115,125))" }}>No posting records found.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Number</th>
              <th style={styles.th}>Post Date</th>
              <th style={styles.th}>Post ID</th>
              <th style={styles.th}>Count</th>
              <th style={styles.th}>Total Amount</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Posted By</th>
            </tr>
          </thead>
          <tbody>
            {history.map((row) => (
              <tr key={row.sys_id}>
                <td style={styles.td}>{row.number || "—"}</td>
                <td style={styles.td}>{row.post_date}</td>
                <td style={styles.td}>{(row.post_id || "").toUpperCase()}</td>
                <td style={styles.td}>{row.total_count}</td>
                <td style={styles.td}>${(row.total_amount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.statusBadge, ...getStatusColor(row.status) }}>
                    {row.status || "—"}
                  </span>
                </td>
                <td style={styles.td}>{row.posted_by || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
