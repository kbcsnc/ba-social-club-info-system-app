import React from "react";
import MemberCard from "./MemberCard";

interface MemberData {
  sys_id: string;
  member_id: string;
  employee_no: string;
  department: string;
  working_location: string;
  current_status: string;
  member_type: string;
  class_code: string;
  subscription_start_date: string;
  subscription_paid_through: string;
  gym_member: string;
  gym_location: string;
  gym_start_date: string;
  mobile: string;
  private_email: string;
  office_phone: string;
  member_start_date: string;
}

interface MemberOption {
  sys_id: string;
  private_email: string;
  member_id: string;
}

const STATUS_COLORS: Record<string, string> = {
  normal: "var(--scis-success)",
  pending: "var(--scis-warning)",
  cancelled: "var(--scis-error)",
  resigned: "var(--scis-error)",
  terminated: "var(--scis-error)",
  retired: "var(--scis-text-secondary)",
};

function formatNameFromEmail(email: string): string {
  if (!email || !email.includes("@")) return email || "";
  const localPart = email.split("@")[0];
  return localPart
    .split(".")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function formatLabel(value: string): string {
  if (!value) return "—";
  return value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, " ");
}

function formatGymLocation(loc: string): string {
  if (loc === "hv") return "Happy Valley";
  if (loc === "st") return "Sha Tin";
  return loc || "—";
}

export default function MembershipView() {
  const [memberId, setMemberId] = React.useState<string>(
    () => sessionStorage.getItem("scis_member_id") || ""
  );
  const [member, setMember] = React.useState<MemberData | null>(null);
  const [members, setMembers] = React.useState<MemberOption[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState("");

  /* Auto-detect member by sys_user or fetch all for manual linking */
  React.useEffect(() => {
    if (memberId) return; // already linked

    // First, try auto-detect by matching sys_user to logged-in user
    fetch(
      `/api/now/table/x_snc_social_club_member?sysparm_query=sys_user=javascript:gs.getUserID()&sysparm_fields=sys_id,private_email,member_id&sysparm_limit=1`,
      {
        headers: {
          Accept: "application/json",
          "X-UserToken": (window as any).g_ck || "",
        },
      }
    )
      .then((r) => r.json())
      .then((json) => {
        const results = json.result || [];
        if (results.length > 0) {
          // Auto-link!
          const found = results[0];
          sessionStorage.setItem("scis_member_id", found.sys_id);
          setMemberId(found.sys_id);
        } else {
          // Fall back to manual selection
          return fetch(
            `/api/now/table/x_snc_social_club_member?sysparm_query=current_status=normal&sysparm_fields=sys_id,private_email,member_id&sysparm_limit=200`,
            {
              headers: {
                Accept: "application/json",
                "X-UserToken": (window as any).g_ck || "",
              },
            }
          )
            .then((r2) => r2.json())
            .then((json2) => setMembers(json2.result || []));
        }
      })
      .catch(() => {});
  }, [memberId]);

  /* Fetch member profile once linked */
  React.useEffect(() => {
    if (!memberId) return;
    setLoading(true);
    fetch(
      `/api/now/table/x_snc_social_club_member/${memberId}?sysparm_display_value=true&sysparm_fields=sys_id,member_id,employee_no,department,working_location,current_status,member_type,class_code,subscription_start_date,subscription_paid_through,gym_member,gym_location,gym_start_date,mobile,private_email,office_phone,member_start_date`,
      {
        headers: {
          Accept: "application/json",
          "X-UserToken": (window as any).g_ck || "",
        },
      }
    )
      .then((r) => r.json())
      .then((json) => setMember(json.result || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [memberId]);

  /* Handle linking */
  function handleLink() {
    if (!selectedId) return;
    sessionStorage.setItem("scis_member_id", selectedId);
    setMemberId(selectedId);
  }

  function handleUnlink() {
    sessionStorage.removeItem("scis_member_id");
    setMemberId("");
    setMember(null);
  }

  /* Not linked yet */
  if (!memberId) {
    return (
      <section className="membership-link">
        <div className="membership-link__card">
          <div className="membership-link__icon">🔗</div>
          <h2 className="membership-link__title">Link Your Membership</h2>
          <p className="membership-link__text">
            Select your member profile to view your membership details and digital card.
          </p>
          <div className="membership-link__form">
            <select
              className="portal-form__input portal-form__select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              <option value="">-- Select your profile --</option>
              {members.map((m) => (
                <option key={m.sys_id} value={m.sys_id}>
                  {formatNameFromEmail(m.private_email)} ({m.member_id})
                </option>
              ))}
            </select>
            <button
              className="portal-btn"
              onClick={handleLink}
              disabled={!selectedId}
              type="button"
            >
              Link Membership
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (loading || !member) {
    return (
      <section className="membership-profile">
        <p className="membership-profile__loading">Loading profile...</p>
      </section>
    );
  }

  const memberName = formatNameFromEmail(member.private_email);
  const isGym = member.gym_member === "true" || member.gym_member === "Yes";
  const statusColor = STATUS_COLORS[member.current_status] || "var(--scis-text-secondary)";

  return (
    <section className="membership-profile">
      {/* Digital Member Card */}
      <div className="membership-profile__card-wrapper">
        <MemberCard
          name={memberName}
          memberId={member.member_id}
          status={member.current_status}
          memberType={member.member_type}
          classCode={member.class_code}
          gymMember={isGym}
          gymLocation={member.gym_location}
          memberSince={member.member_start_date}
          paidThrough={member.subscription_paid_through}
        />
        <button
          className="membership-profile__unlink"
          onClick={handleUnlink}
          type="button"
          title="Unlink membership"
        >
          Unlink
        </button>
      </div>

      {/* Profile Details */}
      <div className="membership-profile__details">
        <h2 className="membership-profile__name">{memberName}</h2>

        <div className="membership-profile__grid">
          <div className="membership-profile__field">
            <span className="membership-profile__label">Member ID</span>
            <span className="membership-profile__value">{member.member_id}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Employee No</span>
            <span className="membership-profile__value">{member.employee_no || "—"}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Department</span>
            <span className="membership-profile__value">{member.department || "—"}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Working Location</span>
            <span className="membership-profile__value">{member.working_location || "—"}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Status</span>
            <span className="membership-profile__value">
              <span
                className="membership-status"
                style={{ background: statusColor, color: "#fff" }}
              >
                {formatLabel(member.current_status)}
              </span>
            </span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Membership Type</span>
            <span className="membership-profile__value">{formatLabel(member.member_type)}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Class Code</span>
            <span className="membership-profile__value">{formatLabel(member.class_code)}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Subscription Start</span>
            <span className="membership-profile__value">{member.subscription_start_date || "—"}</span>
          </div>
          <div className="membership-profile__field">
            <span className="membership-profile__label">Paid Through</span>
            <span className="membership-profile__value">{member.subscription_paid_through || "—"}</span>
          </div>
        </div>

        {/* Gym Section */}
        <div className="membership-profile__section">
          <h3 className="membership-profile__section-title">🏋️ Gym Membership</h3>
          <div className="membership-profile__grid">
            <div className="membership-profile__field">
              <span className="membership-profile__label">Gym Member</span>
              <span className="membership-profile__value">{isGym ? "Yes" : "No"}</span>
            </div>
            {isGym && (
              <>
                <div className="membership-profile__field">
                  <span className="membership-profile__label">Location</span>
                  <span className="membership-profile__value">{formatGymLocation(member.gym_location)}</span>
                </div>
                <div className="membership-profile__field">
                  <span className="membership-profile__label">Start Date</span>
                  <span className="membership-profile__value">{member.gym_start_date || "—"}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Contact Section */}
        <div className="membership-profile__section">
          <h3 className="membership-profile__section-title">📞 Contact</h3>
          <div className="membership-profile__grid">
            <div className="membership-profile__field">
              <span className="membership-profile__label">Mobile</span>
              <span className="membership-profile__value">{member.mobile || "—"}</span>
            </div>
            <div className="membership-profile__field">
              <span className="membership-profile__label">Private Email</span>
              <span className="membership-profile__value">{member.private_email || "—"}</span>
            </div>
            <div className="membership-profile__field">
              <span className="membership-profile__label">Office Phone</span>
              <span className="membership-profile__value">{member.office_phone || "—"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
