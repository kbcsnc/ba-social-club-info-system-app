import React, { useEffect, useState } from "react";
import { DashboardService, GroupByResult } from "../services/DashboardService";

const COLORS = {
  red: "#C8102E",
  charcoal: "#1a1a1a",
  ivory: "#F8F5F0",
  gold: "#B8924C",
  lightGray: "#f0ede8",
  border: "#e8e4df",
  muted: "#6b6560",
  white: "#ffffff"
};

const POST_ID_LABELS: Record<string, string> = {
  subs: "Subscription",
  gymn: "Gym Membership",
  evnt: "Event Fees",
  card: "Card Fees",
  depc: "Deposit",
  pnlt: "Penalty"
};

const STATUS_COLORS: Record<string, string> = {
  confirm: "#2E7D32",
  waiting: "#F9A825",
  cancel: "#C8102E"
};

interface GymData {
  hv: number;
  st: number;
  total: number;
}

interface EventStat {
  event_name: string;
  capacity: number;
  event_date: string;
  total_applications: number;
  confirmed: number;
  waiting: number;
  utilization: number;
}

interface RevenueTrend {
  month: string;
  amount: number;
}

function navigateTo(view: string) {
  const url = `${window.location.pathname}?view=${view}`;
  window.history.pushState({}, "", url);
  window.location.search = `?view=${view}`;
}

export default function ReportsView() {
  const [membersByStatus, setMembersByStatus] = useState<GroupByResult[]>([]);
  const [membersByDept, setMembersByDept] = useState<GroupByResult[]>([]);
  const [gymData, setGymData] = useState<GymData>({ hv: 0, st: 0, total: 0 });
  const [postingByType, setPostingByType] = useState<GroupByResult[]>([]);
  const [revenueTrend, setRevenueTrend] = useState<RevenueTrend[]>([]);
  const [eventStats, setEventStats] = useState<EventStat[]>([]);
  const [appsByStatus, setAppsByStatus] = useState<GroupByResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  useEffect(() => {
    const svc = new DashboardService();
    Promise.all([
      svc.getMembersByStatus().then(setMembersByStatus),
      svc.getMembersByDepartment().then((data) => {
        const sorted = data.sort((a, b) => b.count - a.count).slice(0, 10);
        setMembersByDept(sorted);
      }),
      svc.getGymUtilization().then(setGymData),
      svc.getPostingLogsByType().then(setPostingByType),
      svc.getMonthlyRevenueTrend().then(setRevenueTrend),
      svc.getPublishedEventsWithStats().then(setEventStats),
      svc.getApplicationsByStatus().then(setAppsByStatus)
    ]).then(() => setLoading(false));
  }, []);

  const containerStyle: React.CSSProperties = {
    padding: "32px",
    maxWidth: "1200px",
    margin: "0 auto"
  };

  const pageTitle: React.CSSProperties = {
    fontSize: "24px",
    fontWeight: 600,
    color: COLORS.charcoal,
    marginBottom: "8px",
    letterSpacing: "-0.3px"
  };

  const pageSubtitle: React.CSSProperties = {
    fontSize: "14px",
    color: COLORS.muted,
    marginBottom: "32px"
  };

  const sectionStyle = (delay: number): React.CSSProperties => ({
    background: COLORS.white,
    borderRadius: "12px",
    padding: "28px",
    border: `1px solid ${COLORS.border}`,
    marginBottom: "24px",
    animationName: "fadeSlideIn",
    animationDuration: "0.4s",
    animationTimingFunction: "ease-out",
    animationFillMode: "both",
    animationDelay: `${delay}ms`
  });

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: "16px",
    fontWeight: 600,
    color: COLORS.charcoal,
    marginBottom: "20px",
    paddingBottom: "12px",
    borderBottom: `2px solid ${COLORS.lightGray}`
  };

  const subTitleStyle: React.CSSProperties = {
    fontSize: "13px",
    fontWeight: 600,
    color: COLORS.muted,
    textTransform: "uppercase",
    letterSpacing: "0.4px",
    marginBottom: "12px",
    marginTop: "20px"
  };

  const tableStyle: React.CSSProperties = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px"
  };

  const thStyle: React.CSSProperties = {
    textAlign: "left",
    padding: "10px 12px",
    borderBottom: `2px solid ${COLORS.border}`,
    color: COLORS.muted,
    fontWeight: 600,
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  };

  const tdStyle: React.CSSProperties = {
    padding: "10px 12px",
    borderBottom: `1px solid ${COLORS.lightGray}`,
    color: COLORS.charcoal
  };

  const tdRight: React.CSSProperties = {
    ...tdStyle,
    textAlign: "right",
    fontWeight: 600
  };

  const thRight: React.CSSProperties = {
    ...thStyle,
    textAlign: "right"
  };

  const gridTwoCol: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px"
  };

  const gridThreeCol: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "24px"
  };

  const statBox: React.CSSProperties = {
    background: COLORS.ivory,
    borderRadius: "8px",
    padding: "16px",
    textAlign: "center"
  };

  const statValue: React.CSSProperties = {
    fontSize: "28px",
    fontWeight: 700,
    color: COLORS.charcoal
  };

  const statLabel: React.CSSProperties = {
    fontSize: "12px",
    color: COLORS.muted,
    marginTop: "4px",
    textTransform: "uppercase",
    letterSpacing: "0.4px"
  };

  const clickableRow = (rowId: string): React.CSSProperties => ({
    cursor: "pointer",
    transition: "background-color 0.15s ease",
    backgroundColor: hoveredRow === rowId ? COLORS.ivory : "transparent"
  });

  const maxRevenue = Math.max(...revenueTrend.map(r => r.amount), 1);

  const totalPostingCount = postingByType.reduce((sum, p) => sum + p.count, 0);
  const totalApps = appsByStatus.reduce((sum, a) => sum + a.count, 0);

  if (loading) {
    return (
      <div style={containerStyle}>
        <h1 style={pageTitle}>Reports</h1>
        <div style={{ color: COLORS.muted, fontSize: "14px", padding: "40px 0", textAlign: "center" }}>
          Loading report data...
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <h1 style={pageTitle}>Executive Reports</h1>
      <p style={pageSubtitle}>Comprehensive operational overview across all club functions</p>

      {/* Section 1: Member Summary */}
      <div style={sectionStyle(0)}>
        <div style={sectionTitleStyle}>📊 Member Summary</div>
        <div style={gridThreeCol}>
          {/* Members by Status */}
          <div>
            <div style={subTitleStyle}>By Status</div>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Status</th>
                  <th style={thRight}>Count</th>
                </tr>
              </thead>
              <tbody>
                {membersByStatus.map((item) => (
                  <tr
                    key={item.label}
                    style={clickableRow(`member-${item.label}`)}
                    onClick={() => navigateTo("members")}
                    onMouseEnter={() => setHoveredRow(`member-${item.label}`)}
                    onMouseLeave={() => setHoveredRow(null)}
                    title="Click to view members"
                  >
                    <td style={{ ...tdStyle, textTransform: "capitalize" }}>{item.label}</td>
                    <td style={tdRight}>{item.count.toLocaleString()}</td>
                  </tr>
                ))}
                <tr
                  style={clickableRow("member-total")}
                  onClick={() => navigateTo("members")}
                  onMouseEnter={() => setHoveredRow("member-total")}
                  onMouseLeave={() => setHoveredRow(null)}
                  title="Click to view members"
                >
                  <td style={{ ...tdStyle, fontWeight: 700 }}>Total</td>
                  <td style={{ ...tdRight, fontWeight: 700, color: COLORS.red }}>
                    {membersByStatus.reduce((s, m) => s + m.count, 0).toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Members by Department (top 10) */}
          <div>
            <div style={subTitleStyle}>By Department (Top 10)</div>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Department</th>
                  <th style={thRight}>Count</th>
                </tr>
              </thead>
              <tbody>
                {membersByDept.map((item) => (
                  <tr key={item.label}>
                    <td style={tdStyle}>{item.label || "—"}</td>
                    <td style={tdRight}>{item.count.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Gym Utilization */}
          <div>
            <div style={subTitleStyle}>Gym Utilization</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={statBox}>
                <div style={statValue}>{gymData.total}</div>
                <div style={statLabel}>Total Gym Members</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div style={statBox}>
                  <div style={{ ...statValue, fontSize: "22px" }}>{gymData.hv}</div>
                  <div style={statLabel}>Happy Valley</div>
                </div>
                <div style={statBox}>
                  <div style={{ ...statValue, fontSize: "22px" }}>{gymData.st}</div>
                  <div style={statLabel}>Sha Tin</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Application Pipeline */}
      <div style={sectionStyle(50)}>
        <div style={sectionTitleStyle}>📋 Application Pipeline</div>
        <div style={{ marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
            <span style={{ fontSize: "13px", color: COLORS.muted, fontWeight: 600 }}>
              Total Applications: <span style={{ color: COLORS.charcoal }}>{totalApps}</span>
            </span>
          </div>
          {/* Stacked bar */}
          <div
            style={{
              display: "flex",
              height: "36px",
              borderRadius: "8px",
              overflow: "hidden",
              cursor: "pointer",
              border: `1px solid ${COLORS.border}`
            }}
            onClick={() => navigateTo("applications")}
            title="Click to view applications"
          >
            {appsByStatus.map((item) => {
              const pct = totalApps > 0 ? (item.count / totalApps) * 100 : 0;
              if (pct === 0) return null;
              return (
                <div
                  key={item.label}
                  style={{
                    width: `${pct}%`,
                    backgroundColor: STATUS_COLORS[item.label] || COLORS.muted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: "12px",
                    fontWeight: 600,
                    transition: "opacity 0.15s ease"
                  }}
                  title={`${item.label}: ${item.count}`}
                >
                  {pct > 15 ? `${item.label} (${item.count})` : item.count}
                </div>
              );
            })}
          </div>
          {/* Legend */}
          <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
            {appsByStatus.map((item) => (
              <div
                key={item.label}
                style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}
                onClick={() => navigateTo("applications")}
              >
                <div style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "2px",
                  backgroundColor: STATUS_COLORS[item.label] || COLORS.muted
                }} />
                <span style={{ fontSize: "12px", color: COLORS.muted, textTransform: "capitalize" }}>
                  {item.label}: {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Financial Summary */}
      <div style={sectionStyle(100)}>
        <div style={sectionTitleStyle}>💰 Financial Summary</div>
        <div style={gridTwoCol}>
          {/* Posting Logs by Type */}
          <div>
            <div style={subTitleStyle}>Posting Logs by Type</div>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Type</th>
                  <th style={thRight}>Count</th>
                </tr>
              </thead>
              <tbody>
                {postingByType.map((item) => (
                  <tr
                    key={item.label}
                    style={clickableRow(`posting-${item.label}`)}
                    onClick={() => navigateTo("posting")}
                    onMouseEnter={() => setHoveredRow(`posting-${item.label}`)}
                    onMouseLeave={() => setHoveredRow(null)}
                    title="Click to view posting"
                  >
                    <td style={tdStyle}>{POST_ID_LABELS[item.label] || item.label}</td>
                    <td style={tdRight}>{item.count.toLocaleString()}</td>
                  </tr>
                ))}
                <tr
                  style={clickableRow("posting-total")}
                  onClick={() => navigateTo("posting")}
                  onMouseEnter={() => setHoveredRow("posting-total")}
                  onMouseLeave={() => setHoveredRow(null)}
                  title="Click to view posting"
                >
                  <td style={{ ...tdStyle, fontWeight: 700 }}>Total</td>
                  <td style={{ ...tdRight, fontWeight: 700, color: COLORS.gold }}>
                    {totalPostingCount.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Monthly Revenue Trend */}
          <div>
            <div style={subTitleStyle}>Monthly Revenue Trend</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {revenueTrend.map((item) => (
                <div key={item.month} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "12px", color: COLORS.muted, width: "56px", flexShrink: 0 }}>
                    {item.month}
                  </span>
                  <div style={{
                    flex: 1,
                    height: "22px",
                    background: COLORS.lightGray,
                    borderRadius: "4px",
                    overflow: "hidden"
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${maxRevenue > 0 ? (item.amount / maxRevenue) * 100 : 0}%`,
                      background: `linear-gradient(90deg, ${COLORS.gold}, #d4a85a)`,
                      borderRadius: "4px",
                      transition: "width 0.6s ease-out"
                    }} />
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: COLORS.charcoal, width: "70px", textAlign: "right", flexShrink: 0 }}>
                    ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </span>
                </div>
              ))}
            </div>
            {revenueTrend.length === 0 && (
              <div style={{ color: COLORS.muted, fontSize: "13px", padding: "12px 0" }}>
                No revenue data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section 4: Event Summary */}
      <div style={sectionStyle(200)}>
        <div style={sectionTitleStyle}>📅 Event Summary</div>
        {eventStats.length > 0 ? (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Event</th>
                <th style={thRight}>Capacity</th>
                <th style={thRight}>Applications</th>
                <th style={thRight}>Confirmed</th>
                <th style={thRight}>Waiting</th>
                <th style={thRight}>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {eventStats.map((evt, i) => (
                <tr
                  key={i}
                  style={clickableRow(`event-${i}`)}
                  onClick={() => navigateTo("events")}
                  onMouseEnter={() => setHoveredRow(`event-${i}`)}
                  onMouseLeave={() => setHoveredRow(null)}
                  title="Click to view events"
                >
                  <td style={tdStyle}>{evt.event_name}</td>
                  <td style={tdRight}>{evt.capacity}</td>
                  <td style={tdRight}>{evt.total_applications}</td>
                  <td style={tdRight}>{evt.confirmed}</td>
                  <td style={tdRight}>{evt.waiting}</td>
                  <td style={tdRight}>
                    <span style={{
                      display: "inline-block",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      fontSize: "12px",
                      fontWeight: 600,
                      background: evt.utilization >= 80 ? "#e8f5e9" : evt.utilization >= 50 ? "#fff8e1" : COLORS.lightGray,
                      color: evt.utilization >= 80 ? "#2E7D32" : evt.utilization >= 50 ? COLORS.gold : COLORS.muted
                    }}>
                      {evt.utilization}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ color: COLORS.muted, fontSize: "13px", padding: "12px 0", textAlign: "center" }}>
            No published events found
          </div>
        )}
      </div>
    </div>
  );
}
