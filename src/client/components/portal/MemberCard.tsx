import React from "react";

interface MemberCardProps {
  name: string;
  memberId: string;
  status: string;
  memberType: string;
  classCode: string;
  gymMember: boolean;
  gymLocation: string;
  memberSince: string;
  paidThrough: string;
}

const STATUS_COLORS: Record<string, string> = {
  normal: "var(--scis-success)",
  pending: "var(--scis-warning)",
  cancelled: "var(--scis-error)",
  resigned: "var(--scis-error)",
  terminated: "var(--scis-error)",
  retired: "var(--scis-text-secondary)",
};

function formatLabel(value: string): string {
  if (!value) return "—";
  return value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, " ");
}

function formatGymLocation(loc: string): string {
  if (loc === "hv") return "Happy Valley";
  if (loc === "st") return "Sha Tin";
  return loc || "—";
}

export default function MemberCard({
  name,
  memberId,
  status,
  memberType,
  classCode,
  gymMember,
  gymLocation,
  memberSince,
  paidThrough,
}: MemberCardProps) {
  const [flipped, setFlipped] = React.useState(false);

  const statusColor = STATUS_COLORS[status] || "var(--scis-text-secondary)";

  return (
    <div
      className={`member-card ${flipped ? "member-card--flipped" : ""}`}
      onClick={() => setFlipped(!flipped)}
      title="Click to flip"
    >
      <div className="member-card__inner">
        {/* Front */}
        <div className="member-card__front">
          <div className="member-card__front-top">
            <span className="member-card__monogram">SSC</span>
            <span className="member-card__org">STAFF SOCIAL CLUB</span>
          </div>
          <div className="member-card__front-center">
            <span className="member-card__name">{name}</span>
            <span className="member-card__id">{memberId}</span>
          </div>
          <div className="member-card__front-bottom">
            <span
              className="member-card__status-pill"
              style={{ background: statusColor, color: "#fff" }}
            >
              {formatLabel(status)}
            </span>
            <span className="member-card__type">
              {formatLabel(memberType)} · {formatLabel(classCode)}
            </span>
          </div>
        </div>

        {/* Back */}
        <div className="member-card__back">
          <div className="member-card__back-content">
            <div className="member-card__back-row">
              <span className="member-card__back-label">Gym Entitlement</span>
              <span className="member-card__back-value">
                {gymMember ? `Yes — ${formatGymLocation(gymLocation)}` : "No"}
              </span>
            </div>
            <div className="member-card__back-row">
              <span className="member-card__back-label">Member Since</span>
              <span className="member-card__back-value">{memberSince || "—"}</span>
            </div>
            <div className="member-card__back-row">
              <span className="member-card__back-label">Paid Through</span>
              <span className="member-card__back-value">{paidThrough || "—"}</span>
            </div>
            <div className="member-card__back-row">
              <span className="member-card__back-label">Card Holder Type</span>
              <span className="member-card__back-value">Primary</span>
            </div>
          </div>
          <div className="member-card__back-footer">
            <span className="member-card__monogram">SSC</span>
          </div>
        </div>
      </div>
    </div>
  );
}
