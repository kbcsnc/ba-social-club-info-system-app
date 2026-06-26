import React, { useEffect, useState, useRef } from "react";
import { DashboardService, GroupByResult } from "../services/DashboardService";

import type { NavigateFn } from "../types";

interface DashboardProps {
  navigateToView: NavigateFn;
}

interface Metrics {
  activeMembers: number;
  openApplications: number;
  upcomingEvents: number;
  monthlyRevenue: number;
}

interface TooltipMember {
  name: string;
  member_id: string;
}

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

const STATUS_COLORS: Record<string, string> = {
  normal: "#2E7D32",
  pending: "#B8924C",
  cancelled: "#C8102E",
  resigned: "#8B5E3C",
  terminated: "#5D4037",
  retired: "#607D8B"
};

const APP_STATUS_COLORS: Record<string, string> = {
  waiting: "#B8924C",
  confirm: "#2E7D32",
  cancel: "#C8102E"
};

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}

export default function Dashboard({ navigateToView }: DashboardProps) {
  const [userName, setUserName] = useState("User");
  const [metrics, setMetrics] = useState<Metrics>({ activeMembers: 0, openApplications: 0, upcomingEvents: 0, monthlyRevenue: 0 });
  const [membersByStatus, setMembersByStatus] = useState<GroupByResult[]>([]);
  const [appsByStatus, setAppsByStatus] = useState<GroupByResult[]>([]);
  const [activity, setActivity] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Tooltip state for Member Distribution
  const [hoveredStatus, setHoveredStatus] = useState<string | null>(null);
  const [tooltipMembers, setTooltipMembers] = useState<TooltipMember[]>([]);
  const tooltipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const svc = new DashboardService();
    svc.getUserName().then(setUserName);
    Promise.all([
      svc.getActiveMembers(),
      svc.getPendingApplications(),
      svc.getUpcomingEvents(),
      svc.getMonthlyRevenue()
    ]).then(([activeMembers, openApplications, upcomingEvents, monthlyRevenue]) => {
      setMetrics({ activeMembers, openApplications, upcomingEvents, monthlyRevenue });
      setLoaded(true);
    });
    svc.getMembersByStatus().then(setMembersByStatus);
    svc.getApplicationsByStatus().then(setAppsByStatus);
    svc.getRecentActivity().then(setActivity);
  }, []);

  const handleBarMouseEnter = (statusKey: string) => {
    if (tooltipTimeout.current) {
      clearTimeout(tooltipTimeout.current);
      tooltipTimeout.current = null;
    }
    setHoveredStatus(statusKey);
    setTooltipMembers([]);
    const url = `/api/now/table/x_snc_social_club_member?sysparm_query=current_status=${statusKey}&sysparm_fields=member_id,name&sysparm_display_value=true&sysparm_limit=50`;
    fetch(url, {
      headers: {
        "Accept": "application/json",
        "X-UserToken": (window as any).g_ck || ""
      }
    })
      .then(r => r.json())
      .then(data => {
        if (data.result) {
          setTooltipMembers(data.result.map((r: any) => ({ name: r.name || "", member_id: r.member_id || "" })));
        }
      })
      .catch(() => setTooltipMembers([]));
  };

  const handleBarMouseLeave = () => {
    tooltipTimeout.current = setTimeout(() => {
      setHoveredStatus(null);
      setTooltipMembers([]);
    }, 150);
  };

  const totalMembers = membersByStatus.reduce((sum, m) => sum + m.count, 0);
  const maxMemberCount = Math.max(...membersByStatus.map(m => m.count), 1);
  const totalApps = appsByStatus.reduce((sum, a) => sum + a.count, 0);

  const cards = [
    { key: "active", label: "Active Members", value: metrics.activeMembers, icon: "👥", view: "members", accent: COLORS.gold, query: "current_status=normal" },
    { key: "apps", label: "Open Applications", value: metrics.openApplications, icon: "📋", view: "applications", accent: COLORS.red, query: "status=waiting" },
    { key: "events", label: "Upcoming Events", value: metrics.upcomingEvents, icon: "📅", view: "events", accent: "#2E7D32" },
    { key: "revenue", label: "Monthly Revenue", value: metrics.monthlyRevenue, icon: "💰", view: "posting", accent: COLORS.gold, isCurrency: true }
  ];

  const containerStyle: React.CSSProperties = {
    padding: "32px",
    maxWidth: "1200px",
    margin: "0 auto"
  };

  const greetingStyle: React.CSSProperties = {
    fontSize: "24px",
    fontWeight: 600,
    color: COLORS.charcoal,
    marginBottom: "28px",
    letterSpacing: "-0.3px"
  };

  const rowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginBottom: "28px"
  };

  const cardStyle = (accent: string, index: number): React.CSSProperties => ({
    background: COLORS.white,
    borderRadius: "12px",
    padding: "24px",
    border: `1px solid ${COLORS.border}`,
    cursor: "pointer",
    transition: "box-shadow 0.2s ease, transform 0.2s ease",
    position: "relative",
    overflow: "hidden",
    animationName: "fadeSlideIn",
    animationDuration: "0.4s",
    animationTimingFunction: "ease-out",
    animationFillMode: "both",
    animationDelay: `${index * 80}ms`
  });

  const cardAccentBar = (accent: string): React.CSSProperties => ({
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: accent,
    borderRadius: "12px 12px 0 0"
  });

  const cardIconStyle: React.CSSProperties = {
    fontSize: "28px",
    marginBottom: "12px"
  };

  const cardValueStyle: React.CSSProperties = {
    fontSize: "32px",
    fontWeight: 700,
    color: COLORS.charcoal,
    lineHeight: 1.1,
    marginBottom: "4px"
  };

  const cardLabelStyle: React.CSSProperties = {
    fontSize: "13px",
    color: COLORS.muted,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  };

  const row2Style: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "28px"
  };

  const panelStyle = (index: number): React.CSSProperties => ({
    background: COLORS.white,
    borderRadius: "12px",
    padding: "24px",
    border: `1px solid ${COLORS.border}`,
    animationName: "fadeSlideIn",
    animationDuration: "0.4s",
    animationTimingFunction: "ease-out",
    animationFillMode: "both",
    animationDelay: `${400 + index * 100}ms`
  });

  const panelTitleStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 600,
    color: COLORS.charcoal,
    marginBottom: "16px",
    textTransform: "uppercase",
    letterSpacing: "0.4px"
  };

  const barRowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
    gap: "10px",
    cursor: "pointer",
    position: "relative"
  };

  const barLabelStyle: React.CSSProperties = {
    fontSize: "12px",
    color: COLORS.muted,
    width: "80px",
    textTransform: "capitalize",
    flexShrink: 0
  };

  const barTrackStyle: React.CSSProperties = {
    flex: 1,
    height: "18px",
    background: COLORS.lightGray,
    borderRadius: "9px",
    overflow: "hidden"
  };

  const barCountStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 600,
    color: COLORS.charcoal,
    width: "36px",
    textAlign: "right",
    flexShrink: 0
  };

  const activityPanelStyle: React.CSSProperties = {
    background: COLORS.white,
    borderRadius: "12px",
    padding: "24px",
    border: `1px solid ${COLORS.border}`,
    animationName: "fadeSlideIn",
    animationDuration: "0.4s",
    animationTimingFunction: "ease-out",
    animationFillMode: "both",
    animationDelay: "600ms"
  };

  const activityItemStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: `1px solid ${COLORS.lightGray}`,
    fontSize: "13px"
  };

  const activityTextStyle: React.CSSProperties = {
    color: COLORS.charcoal,
    fontWeight: 500
  };

  const activityTimeStyle: React.CSSProperties = {
    color: COLORS.muted,
    fontSize: "12px",
    flexShrink: 0,
    marginLeft: "12px"
  };

  const segmentedBarContainer: React.CSSProperties = {
    display: "flex",
    height: "32px",
    borderRadius: "8px",
    overflow: "hidden",
    marginBottom: "16px"
  };

  const legendStyle: React.CSSProperties = {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap"
  };

  const legendItemStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    color: COLORS.muted
  };

  const tooltipStyle: React.CSSProperties = {
    position: "absolute",
    top: "100%",
    left: "80px",
    marginTop: "4px",
    background: COLORS.white,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "8px",
    padding: "12px",
    maxHeight: "200px",
    overflowY: "auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
    zIndex: 1000,
    minWidth: "180px",
    fontSize: "12px",
    color: COLORS.charcoal
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <h1 style={greetingStyle}>
        {getGreeting()}, {userName}
      </h1>

      {/* Row 1: Hero KPI Cards */}
      <div style={rowStyle}>
        {cards.map((card, i) => (
          <div
            key={card.key}
            style={cardStyle(card.accent, i)}
            role="button"
            tabIndex={0}
            onClick={() => navigateToView(card.view, null, { query: (card as any).query })}
            onKeyDown={(e) => { if (e.key === "Enter") navigateToView(card.view, null, { query: (card as any).query }); }}
          >
            <div style={cardAccentBar(card.accent)} />
            <div style={cardIconStyle}>{card.icon}</div>
            <div style={cardValueStyle}>
              {loaded ? (card.isCurrency ? formatCurrency(card.value) : card.value.toLocaleString()) : "—"}
            </div>
            <div style={cardLabelStyle}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* Row 2: Operational Insights */}
      <div style={row2Style}>
        {/* Member Distribution */}
        <div style={{ ...panelStyle(0), position: "relative", zIndex: 10 }}>
          <div style={panelTitleStyle}>Member Distribution</div>
          {membersByStatus.length === 0 && (
            <div style={{ color: COLORS.muted, fontSize: "13px" }}>Loading...</div>
          )}
          {membersByStatus.map((item) => {
            const pct = totalMembers > 0 ? (item.count / maxMemberCount) * 100 : 0;
            const color = STATUS_COLORS[item.label.toLowerCase()] || COLORS.muted;
            const statusKey = item.label.toLowerCase();
            return (
              <div
                key={item.label}
                style={barRowStyle}
                role="button"
                tabIndex={0}
                onClick={() => navigateToView("members", null, { query: "current_status=" + statusKey })}
                onKeyDown={(e) => { if (e.key === "Enter") navigateToView("members", null, { query: "current_status=" + statusKey }); }}
                onMouseEnter={() => handleBarMouseEnter(statusKey)}
                onMouseLeave={handleBarMouseLeave}
              >
                <span style={barLabelStyle}>{item.label}</span>
                <div style={barTrackStyle}>
                  <div style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: color,
                    borderRadius: "9px",
                    transition: "width 0.6s ease-out"
                  }} />
                </div>
                <span style={barCountStyle}>{item.count}</span>
                {hoveredStatus === statusKey && (
                  <div
                    style={tooltipStyle}
                    onMouseEnter={() => {
                      if (tooltipTimeout.current) {
                        clearTimeout(tooltipTimeout.current);
                        tooltipTimeout.current = null;
                      }
                    }}
                    onMouseLeave={handleBarMouseLeave}
                  >
                    <div style={{ fontWeight: 600, marginBottom: "8px", textTransform: "capitalize" }}>
                      {statusKey} Members
                    </div>
                    {tooltipMembers.length === 0 && (
                      <div style={{ color: COLORS.muted, fontStyle: "italic" }}>Loading...</div>
                    )}
                    {tooltipMembers.map((m, idx) => (
                      <div key={idx} style={{ padding: "3px 0", borderBottom: idx < tooltipMembers.length - 1 ? `1px solid ${COLORS.lightGray}` : "none" }}>
                        {m.name ? `${m.name} (${m.member_id})` : m.member_id}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Application Pipeline */}
        <div style={panelStyle(1)}>
          <div style={panelTitleStyle}>Application Pipeline</div>
          {totalApps > 0 ? (
            <>
              <div style={segmentedBarContainer}>
                {appsByStatus.map((item) => {
                  const pct = (item.count / totalApps) * 100;
                  const color = APP_STATUS_COLORS[item.label.toLowerCase()] || COLORS.muted;
                  return (
                    <div
                      key={item.label}
                      style={{
                        width: `${pct}%`,
                        background: color,
                        transition: "width 0.6s ease-out",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: COLORS.white,
                        fontSize: "11px",
                        fontWeight: 600,
                        minWidth: pct > 5 ? "auto" : "0px",
                        cursor: "pointer"
                      }}
                      title={`${item.label}: ${item.count}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => navigateToView("applications", null, { query: "status=" + item.label.toLowerCase() })}
                      onKeyDown={(e) => { if (e.key === "Enter") navigateToView("applications", null, { query: "status=" + item.label.toLowerCase() }); }}
                    >
                      {pct > 10 ? item.count : ""}
                    </div>
                  );
                })}
              </div>
              <div style={legendStyle}>
                {appsByStatus.map((item) => {
                  const color = APP_STATUS_COLORS[item.label.toLowerCase()] || COLORS.muted;
                  return (
                    <div
                      key={item.label}
                      style={{ ...legendItemStyle, cursor: "pointer" }}
                      role="button"
                      tabIndex={0}
                      onClick={() => navigateToView("applications", null, { query: "status=" + item.label.toLowerCase() })}
                      onKeyDown={(e) => { if (e.key === "Enter") navigateToView("applications", null, { query: "status=" + item.label.toLowerCase() }); }}
                    >
                      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: color }} />
                      <span style={{ textTransform: "capitalize" }}>{item.label}</span>
                      <span style={{ fontWeight: 600, color: COLORS.charcoal }}>{item.count}</span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div style={{ color: COLORS.muted, fontSize: "13px" }}>No applications found</div>
          )}
        </div>
      </div>

      {/* Row 3: Activity Feed */}
      <div style={activityPanelStyle}>
        <div style={panelTitleStyle}>Recent Activity</div>
        {activity.length === 0 && (
          <div style={{ color: COLORS.muted, fontSize: "13px", padding: "12px 0" }}>
            No recent activity to display
          </div>
        )}
        {activity.map((item, i) => (
          <div key={i} style={{ ...activityItemStyle, borderBottom: i === activity.length - 1 ? "none" : activityItemStyle.borderBottom }}>
            <span style={activityTextStyle}>
              {item.text}
            </span>
            <span style={activityTimeStyle}>
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
