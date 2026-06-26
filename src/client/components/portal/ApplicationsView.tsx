import React from "react";

interface ApplicationsViewProps {
  onNavigate: (view: string) => void;
}

function dv(field: any): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  if (typeof field === "object" && "display_value" in field) return field.display_value || "";
  return String(field);
}

const STATUS_STYLES: Record<string, { bg: string; color: string }> = {
  "Pending Dispatch": { bg: "#B8924C", color: "#fff" },
  "Open": { bg: "#034AE8", color: "#fff" },
  "Work in Progress": { bg: "#034AE8", color: "#fff" },
  "Closed Complete": { bg: "#2E7D32", color: "#fff" },
  "Closed Incomplete": { bg: "#C8102E", color: "#fff" },
  "Cancelled": { bg: "#6b6560", color: "#fff" },
};

function getStatusStyle(status: string): { bg: string; color: string } {
  return STATUS_STYLES[status] || { bg: "#6b6560", color: "#fff" };
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function ApplicationsView({ onNavigate }: ApplicationsViewProps) {
  const [items, setItems] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch(
      `/api/now/table/sc_req_item?sysparm_query=request.requested_for=javascript:gs.getUserID()^cat_itemINa7ce9dfda31e444ab404ce57985be280,e5f156573184401088e12eabb881c0a5,4b57339818bf44ffb4f35f4b04298d9d&sysparm_display_value=all&sysparm_fields=sys_id,number,cat_item,short_description,state,sys_created_on,request&sysparm_limit=50&ORDERBYDESCsys_created_on`,
      {
        headers: {
          Accept: "application/json",
          "X-UserToken": (window as any).g_ck || "",
        },
      }
    )
      .then((r) => r.json())
      .then((json) => setItems(json.result || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = (sysId: string) => {
    setExpandedId((prev) => (prev === sysId ? null : sysId));
  };

  if (loading) {
    return <p style={{ textAlign: "center", color: "var(--scis-text-secondary)" }}>Loading requests...</p>;
  }

  if (items.length === 0) {
    return (
      <section className="portal-empty">
        <div className="portal-empty__icon">📋</div>
        <h2 className="portal-empty__title">No requests yet</h2>
        <p className="portal-empty__text">Browse services to get started with your first request.</p>
        <button
          className="portal-btn"
          onClick={() => onNavigate("services")}
          type="button"
        >
          Browse Services →
        </button>
      </section>
    );
  }

  const rowBaseStyle: React.CSSProperties = {
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    marginBottom: "10px",
    overflow: "hidden",
    transition: "box-shadow 0.2s ease",
  };

  const rowHeaderStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    padding: "16px 20px",
    cursor: "pointer",
    gap: "12px",
  };

  const chevronStyle = (isExpanded: boolean): React.CSSProperties => ({
    fontSize: "12px",
    color: "#888",
    transition: "transform 0.2s ease",
    transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
    flexShrink: 0,
  });

  const detailPanelStyle: React.CSSProperties = {
    paddingTop: "12px",
    padding: "12px 20px 20px 44px",
    borderTop: "1px solid #f0ede8",
    background: "#f8f9fa",
    animation: "fadeIn 0.2s ease",
  };

  const detailCardStyle: React.CSSProperties = {
    background: "#fff",
    borderRadius: "8px",
    padding: "20px",
    border: "1px solid #e8e4df",
  };

  const detailServiceNameStyle: React.CSSProperties = {
    fontSize: "1rem",
    fontWeight: 700,
    color: "#034AE8",
    marginBottom: "16px",
    paddingBottom: "12px",
    borderBottom: "1px solid #f0ede8",
  };

  const detailGridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px 24px",
  };

  const detailLabelStyle: React.CSSProperties = {
    fontSize: "0.72rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.4px",
    color: "#999",
    marginBottom: "4px",
  };

  const detailValueStyle: React.CSSProperties = {
    fontSize: "0.88rem",
    fontWeight: 500,
    color: "#1a1a1a",
  };

  return (
    <section className="portal-applications">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {items.map((item) => {
        const statusStr = dv(item.state) || "";
        const style = getStatusStyle(statusStr);
        const isExpanded = expandedId === item.sys_id;
        const serviceName = dv(item.cat_item) || "Service";
        const reqNumber = dv(item.request) || "";
        const ritmNumber = dv(item.number) || "";
        const description = dv(item.short_description) || "";
        const createdOn = dv(item.sys_created_on) || "";

        return (
          <div key={item.sys_id} style={rowBaseStyle}>
            <div
              style={rowHeaderStyle}
              onClick={() => handleToggle(item.sys_id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") handleToggle(item.sys_id); }}
              aria-expanded={isExpanded}
            >
              <span style={chevronStyle(isExpanded)}>▶</span>
              <span style={{ flex: 1, fontSize: "0.88rem", color: "#1a1a1a", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {reqNumber} — {serviceName}
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: "12px",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  background: style.bg,
                  color: style.color,
                  whiteSpace: "nowrap",
                }}
              >
                {statusStr}
              </span>
            </div>
            {isExpanded && (
              <div style={detailPanelStyle}>
                <div style={detailCardStyle}>
                  <div style={detailServiceNameStyle}>{serviceName}</div>
                  <div style={detailGridStyle}>
                    <div>
                      <div style={detailLabelStyle}>Request No</div>
                      <div style={detailValueStyle}>{reqNumber || "—"}</div>
                    </div>
                    <div>
                      <div style={detailLabelStyle}>Item No</div>
                      <div style={detailValueStyle}>{ritmNumber || "—"}</div>
                    </div>
                    <div>
                      <div style={detailLabelStyle}>Status</div>
                      <div style={detailValueStyle}>
                        <span style={{
                          display: "inline-block",
                          padding: "2px 8px",
                          borderRadius: "10px",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          background: style.bg,
                          color: style.color,
                        }}>
                          {statusStr}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div style={detailLabelStyle}>Submitted</div>
                      <div style={detailValueStyle}>{formatDate(createdOn)}</div>
                    </div>
                  </div>
                  {description && (
                    <div style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #f0ede8" }}>
                      <div style={detailLabelStyle}>Description</div>
                      <div style={{ ...detailValueStyle, color: "#555" }}>{description}</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
