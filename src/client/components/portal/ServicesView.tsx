import React from "react";
import MemberCard from "./MemberCard";

/* ─── Types ─── */
interface CatalogItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconClass: string;
}

interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "select" | "checkbox" | "textarea" | "reference" | "boolean_select";
  mandatory?: boolean;
  choices?: { value: string; label: string }[];
  referenceTable?: string;
  referenceDisplayField?: string;
  referenceExtraField?: string;
  referenceFilter?: string;
  conditionalOn?: { field: string; value: string };
  hiddenUnless?: { field: string; value: string };
}

interface ReferenceOption {
  sys_id: string;
  display: string;
  extra?: string;
}

interface MemberData {
  sys_id: string;
  member_id: string;
  private_email: string;
  current_status: string;
  member_type: string;
  class_code: string;
  gym_member: string;
  gym_location: string;
  subscription_paid_through: string;
  member_start_date: string;
}

interface ServicesViewProps {
  onNavigate: (view: string) => void;
}

type FormView = "cards" | "form" | "success";

/* ─── Catalog Item Definitions ─── */
const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "a7ce9dfda31e444ab404ce57985be280",
    title: "Membership Application",
    description:
      "Apply to join the HKJC Staff Social Club. Fill in your employee details, select membership type, and submit for manager approval.",
    icon: "\u{1F464}",
    iconClass: "membership",
  },
  {
    id: "e5f156573184401088e12eabb881c0a5",
    title: "Event Registration",
    description:
      "Register for upcoming social club events. Choose your event, specify the number of tickets, and add any dietary or special requirements.",
    icon: "\u{1F389}",
    iconClass: "event",
  },
  {
    id: "4b57339818bf44ffb4f35f4b04298d9d",
    title: "Member Card Request",
    description:
      "Request a new or replacement member card for yourself or a dependent. Available for primary holders, spouses, and children.",
    icon: "\u{1F4B3}",
    iconClass: "card",
  },
];

/* ─── Form Field Definitions Per Catalog Item ─── */
const FORM_FIELDS: Record<string, FormField[]> = {
  // Membership Application
  a7ce9dfda31e444ab404ce57985be280: [
    { name: "employee_no", label: "Employee Number", type: "text", mandatory: true },
    { name: "full_name", label: "Full Name", type: "text", mandatory: true },
    { name: "department", label: "Department", type: "text", mandatory: true },
    { name: "working_location", label: "Working Location", type: "text" },
    { name: "mobile_number", label: "Mobile Number", type: "text", mandatory: true },
    { name: "private_email", label: "Private Email", type: "email", mandatory: true },
    {
      name: "membership_type",
      label: "Membership Type",
      type: "select",
      mandatory: true,
      choices: [
        { value: "individual", label: "Individual" },
        { value: "family", label: "Family" },
      ],
    },
    {
      name: "class_code",
      label: "Class Code",
      type: "select",
      mandatory: true,
      choices: [
        { value: "staff", label: "Staff" },
        { value: "contract", label: "Contract" },
        { value: "part_time", label: "Part Time" },
      ],
    },
    {
      name: "gym_membership",
      label: "Gym Membership",
      type: "boolean_select",
    },
    {
      name: "gym_location",
      label: "Gym Location",
      type: "select",
      choices: [
        { value: "hv", label: "Happy Valley" },
        { value: "st", label: "Sha Tin" },
      ],
      hiddenUnless: { field: "gym_membership", value: "true" },
      conditionalOn: { field: "gym_membership", value: "true" },
    },
    {
      name: "declaration_agree",
      label:
        "I agree to abide by the Club's rules and regulations and understand that membership is subject to approval.",
      type: "checkbox",
      mandatory: true,
    },
  ],

  // Event Registration
  e5f156573184401088e12eabb881c0a5: [
    {
      name: "member_reference",
      label: "Member",
      type: "reference",
      mandatory: true,
      referenceTable: "x_snc_social_club_member",
      referenceDisplayField: "private_email",
      referenceExtraField: "member_id",
    },
    {
      name: "event_reference",
      label: "Event",
      type: "reference",
      mandatory: true,
      referenceTable: "x_snc_social_club_event",
      referenceDisplayField: "event_name",
      referenceExtraField: "event_date",
      referenceFilter: "status=published",
    },
    {
      name: "ticket_qty",
      label: "Number of Tickets",
      type: "select",
      mandatory: true,
      choices: [
        { value: "1", label: "1" },
        { value: "2", label: "2" },
        { value: "3", label: "3" },
        { value: "4", label: "4" },
        { value: "5", label: "5" },
      ],
    },
    { name: "dietary_requirements", label: "Dietary Requirements", type: "textarea" },
    { name: "special_requests", label: "Special Requests", type: "textarea" },
  ],

  // Member Card Request
  "4b57339818bf44ffb4f35f4b04298d9d": [
    {
      name: "member_reference",
      label: "Member",
      type: "reference",
      mandatory: true,
      referenceTable: "x_snc_social_club_member",
      referenceDisplayField: "private_email",
      referenceExtraField: "member_id",
    },
    {
      name: "request_reason",
      label: "Reason for Request",
      type: "select",
      mandatory: true,
      choices: [
        { value: "new_card", label: "New Card" },
        { value: "replacement_lost", label: "Replacement - Lost" },
        { value: "replacement_damaged", label: "Replacement - Damaged" },
        { value: "name_change", label: "Name Change" },
      ],
    },
    {
      name: "holder_type",
      label: "Card Holder Type",
      type: "select",
      mandatory: true,
      choices: [
        { value: "01", label: "Primary" },
        { value: "03", label: "Spouse" },
        { value: "04", label: "Child 1" },
        { value: "05", label: "Child 2" },
        { value: "07", label: "Dependent 1" },
        { value: "08", label: "Dependent 2" },
        { value: "09", label: "Dependent 3" },
      ],
    },
    { name: "holder_name", label: "Card Holder Name", type: "text", mandatory: true },
    { name: "additional_notes", label: "Additional Notes", type: "textarea" },
  ],
};

/* ─── Helper: Extract display value from field that may be string or object ─── */
function dv(field: any): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  if (typeof field === "object" && "display_value" in field) return field.display_value || "";
  return String(field);
}

/* ─── Helper: Format name from email ─── */
function formatNameFromEmail(email: string): string {
  if (!email || !email.includes("@")) return email || "";
  const localPart = email.split("@")[0];
  return localPart
    .split(".")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

/* ─── Helper: Status dot color ─── */
function getStatusDotColor(status: string): string {
  const s = (status || "").toLowerCase();
  if (s === "normal") return "var(--scis-success)";
  if (s === "pending") return "var(--scis-warning)";
  if (s === "cancelled" || s === "resigned" || s === "terminated") return "var(--scis-error)";
  if (s === "retired") return "var(--scis-text-secondary)";
  return "var(--scis-text-secondary)";
}

/* ─── Helper: Format gym location ─── */
function formatGymLocation(loc: string): string {
  if (loc === "hv") return "Happy Valley";
  if (loc === "st") return "Sha Tin";
  return loc || "—";
}

/* ─── Helper: Fetch reference options ─── */
async function fetchReferenceData(
  table: string,
  displayField: string,
  extraField?: string,
  filter?: string
): Promise<ReferenceOption[]> {
  let fields = `sys_id,${displayField}`;
  if (extraField) fields += `,${extraField}`;

  let url = `/api/now/table/${table}?sysparm_fields=${fields}&sysparm_limit=100&sysparm_display_value=true`;
  if (filter) url += `&sysparm_query=${filter}`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "X-UserToken": (window as any).g_ck || "",
    },
  });

  if (!response.ok) return [];
  const json = await response.json();
  const results: any[] = json.result || [];

  return results.map((r) => {
    let displayValue = r[displayField] || r.sys_id;
    if (displayField === "private_email" && displayValue.includes("@")) {
      displayValue = formatNameFromEmail(displayValue);
    }
    return {
      sys_id: r.sys_id,
      display: displayValue,
      extra: extraField ? r[extraField] : undefined,
    };
  });
}

/* ─── Services View Component ─── */
export default function ServicesView({ onNavigate }: ServicesViewProps) {
  const [view, setView] = React.useState<FormView>("cards");
  const [activeItemId, setActiveItemId] = React.useState<string>("");
  const [formData, setFormData] = React.useState<Record<string, string>>({});
  const [touched, setTouched] = React.useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [requestNumber, setRequestNumber] = React.useState("");
  const [referenceData, setReferenceData] = React.useState<Record<string, ReferenceOption[]>>({});
  const [loadingRefs, setLoadingRefs] = React.useState(false);
  const [memberData, setMemberData] = React.useState<MemberData | null>(null);
  const [recentApps, setRecentApps] = React.useState<any[]>([]);
  const [recentAppsLoading, setRecentAppsLoading] = React.useState(true);

  const activeItem = CATALOG_ITEMS.find((i) => i.id === activeItemId);
  const fields = activeItemId ? FORM_FIELDS[activeItemId] || [] : [];

  /* Fetch member data on mount */
  React.useEffect(() => {
    fetch(
      `/api/now/table/x_snc_social_club_member?sysparm_query=sys_user=javascript:gs.getUserID()&sysparm_fields=sys_id,member_id,private_email,current_status,member_type,gym_member,gym_location,subscription_paid_through,member_start_date,class_code&sysparm_limit=1&sysparm_display_value=true`,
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
          setMemberData(results[0]);
        }
      })
      .catch(() => {});
  }, []);

  /* Fetch recent applications on mount */
  React.useEffect(() => {
    fetch(
      `/api/now/table/sc_req_item?sysparm_query=request.requested_for=javascript:gs.getUserID()^cat_itemINa7ce9dfda31e444ab404ce57985be280,e5f156573184401088e12eabb881c0a5,4b57339818bf44ffb4f35f4b04298d9d&sysparm_display_value=all&sysparm_fields=sys_id,number,cat_item,state,sys_created_on,request&sysparm_limit=5&ORDERBYDESCsys_created_on`,
      {
        headers: {
          Accept: "application/json",
          "X-UserToken": (window as any).g_ck || "",
        },
      }
    )
      .then((r) => r.json())
      .then((json) => setRecentApps(json.result || []))
      .catch(() => {})
      .finally(() => setRecentAppsLoading(false));
  }, []);

  /* Check sessionStorage for a pre-selected catalog item (from Events view) */
  React.useEffect(() => {
    if (!memberData) return; // Wait until member data is loaded before processing
    const preselected = sessionStorage.getItem("scis_open_catalog_item");
    if (preselected) {
      sessionStorage.removeItem("scis_open_catalog_item");
      const prefill: Record<string, string> = {};
      // Check if an event was pre-selected (from Events → Register)
      const prefillEvent = sessionStorage.getItem("scis_prefill_event");
      if (prefillEvent) {
        sessionStorage.removeItem("scis_prefill_event");
        prefill["event_reference"] = prefillEvent;
      }
      openForm(preselected, prefill);
    }
  }, [memberData]);

  /* Auto-populate member_reference when memberData loads and form is already open */
  React.useEffect(() => {
    if (memberData?.sys_id && view === "form" && !formData["member_reference"]) {
      setFormData((prev) => ({ ...prev, member_reference: memberData.sys_id }));
    }
  }, [memberData, view]);

  /* Fetch reference data when a form opens */
  React.useEffect(() => {
    if (view !== "form" || !activeItemId) return;

    const refFields = fields.filter((f) => f.type === "reference");
    if (refFields.length === 0) return;

    setLoadingRefs(true);
    const promises = refFields.map((f) =>
      fetchReferenceData(
        f.referenceTable!,
        f.referenceDisplayField!,
        f.referenceExtraField,
        f.referenceFilter
      ).then((options) => ({ fieldName: f.name, options }))
    );

    Promise.all(promises)
      .then((results) => {
        const data: Record<string, ReferenceOption[]> = {};
        results.forEach((r) => {
          data[r.fieldName] = r.options;
        });
        setReferenceData(data);
      })
      .finally(() => setLoadingRefs(false));
  }, [view, activeItemId]);

  function openForm(itemId: string, prefillData?: Record<string, string>) {
    setActiveItemId(itemId);
    // Auto-populate member_reference from logged-in user's member record
    const initialData: Record<string, string> = {};
    if (memberData?.sys_id) {
      // Pre-fill member_reference for any form that has it
      initialData["member_reference"] = memberData.sys_id;
    }
    // Merge any prefill data (e.g. event from Events view)
    if (prefillData) {
      Object.assign(initialData, prefillData);
    }
    setFormData(initialData);
    setTouched({});
    setSubmitting(false);
    setRequestNumber("");
    setReferenceData({});
    setView("form");
  }

  function goBack() {
    setView("cards");
    setActiveItemId("");
  }

  function updateField(name: string, value: string) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function touchField(name: string) {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function hasError(field: FormField): boolean {
    if (!touched[field.name]) return false;
    if (field.mandatory || field.type === "checkbox") {
      const val = formData[field.name] || "";
      if (field.type === "checkbox") return field.mandatory ? val !== "true" : false;
      return val.trim() === "";
    }
    return false;
  }

  function isFieldVisible(field: FormField): boolean {
    if (!field.hiddenUnless) return true;
    return formData[field.hiddenUnless.field] === field.hiddenUnless.value;
  }

  function validateAll(): boolean {
    const allTouched: Record<string, boolean> = {};
    let valid = true;

    fields.forEach((f) => {
      if (!isFieldVisible(f)) return;
      allTouched[f.name] = true;
      const val = formData[f.name] || "";

      if (f.mandatory) {
        if (f.type === "checkbox") {
          if (val !== "true") valid = false;
        } else if (val.trim() === "") {
          valid = false;
        }
      }

      if (f.conditionalOn) {
        const conditionMet = formData[f.conditionalOn.field] === f.conditionalOn.value;
        if (conditionMet && val.trim() === "") valid = false;
      }
    });

    setTouched(allTouched);
    return valid;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateAll()) return;

    setSubmitting(true);
    try {
      const variables: Record<string, string> = {};
      fields.forEach((f) => {
        if (!isFieldVisible(f)) return;
        const val = formData[f.name] || "";
        if (f.type === "checkbox") {
          variables[f.name] = val === "true" ? "true" : "false";
        } else {
          variables[f.name] = val;
        }
      });

      const response = await fetch(
        `/api/sn_sc/servicecatalog/items/${activeItemId}/order_now`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-UserToken": (window as any).g_ck || "",
          },
          body: JSON.stringify({
            sysparm_quantity: "1",
            variables,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const json = await response.json();
      const reqNumber =
        json.result?.request_number ||
        json.result?.number ||
        json.result?.sys_id ||
        "Submitted";
      setRequestNumber(reqNumber);
      setView("success");
    } catch (err: any) {
      alert("Submission failed: " + (err.message || "Unknown error"));
    } finally {
      setSubmitting(false);
    }
  }

  /* ─── Render: Member Summary ─── */
  function renderMemberSummary() {
    if (!memberData) return null;

    const name = formatNameFromEmail(memberData.private_email);
    const gymIsTrue = memberData.gym_member === "true" || memberData.gym_member === "Yes";
    const statusLabel = memberData.current_status
      ? memberData.current_status.charAt(0).toUpperCase() + memberData.current_status.slice(1)
      : "—";

    const summaryStyle: React.CSSProperties = {
      display: "flex",
      alignItems: "center",
      gap: "32px",
      background: "var(--scis-surface-card)",
      borderRadius: "var(--scis-radius)",
      padding: "24px 32px",
      boxShadow: "var(--scis-shadow-card)",
      marginBottom: "32px",
    };

    const cardWrapperStyle: React.CSSProperties = {
      transform: "scale(0.82)",
      transformOrigin: "left center",
      flexShrink: 0,
    };

    const infoStyle: React.CSSProperties = {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    };

    const nameStyle: React.CSSProperties = {
      fontSize: "20px",
      fontWeight: 600,
      color: "var(--scis-text-primary)",
      margin: 0,
    };

    const detailStyle: React.CSSProperties = {
      fontSize: "13px",
      color: "var(--scis-text-secondary)",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    };

    const dotStyle: React.CSSProperties = {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: getStatusDotColor(memberData.current_status),
      flexShrink: 0,
    };

    const linkStyle: React.CSSProperties = {
      fontSize: "13px",
      fontWeight: 600,
      color: "var(--scis-accent)",
      cursor: "pointer",
      border: "none",
      background: "none",
      padding: 0,
      marginTop: "8px",
      textAlign: "left",
    };

    return (
      <div style={summaryStyle}>
        <div style={cardWrapperStyle}>
          <MemberCard
            name={name}
            memberId={memberData.member_id}
            status={memberData.current_status}
            memberType={memberData.member_type}
            classCode={memberData.class_code}
            gymMember={gymIsTrue}
            gymLocation={memberData.gym_location}
            memberSince={memberData.member_start_date}
            paidThrough={memberData.subscription_paid_through}
          />
        </div>
        <div style={infoStyle}>
          <h3 style={nameStyle}>{name}</h3>
          <span style={detailStyle}>Member ID: {memberData.member_id}</span>
          <span style={detailStyle}>
            Status:&nbsp;
            <span style={dotStyle} />
            {statusLabel}
          </span>
          <span style={detailStyle}>
            Gym: {gymIsTrue ? formatGymLocation(memberData.gym_location) : "No"}
          </span>
          <span style={detailStyle}>
            Paid Through: {memberData.subscription_paid_through || "—"}
          </span>
          <button
            type="button"
            style={linkStyle}
            onClick={() => onNavigate("membership")}
          >
            View Full Profile &rarr;
          </button>
        </div>
      </div>
    );
  }

  /* ─── Render: Cards View ─── */
  function renderCards() {
    return (
      <section className="portal-services">
        {CATALOG_ITEMS.map((item) => (
          <div key={item.id} className="portal-card">
            <div className={`portal-card__icon portal-card__icon--${item.iconClass}`}>
              {item.icon}
            </div>
            <h2 className="portal-card__title">{item.title}</h2>
            <p className="portal-card__description">{item.description}</p>
            <div className="portal-card__action">
              <button
                className="portal-btn"
                onClick={() => openForm(item.id)}
                type="button"
              >
                Request &rarr;
              </button>
            </div>
          </div>
        ))}
      </section>
    );
  }

  /* ─── Render: A single form field ─── */
  function renderField(field: FormField) {
    if (!isFieldVisible(field)) return null;

    const value = formData[field.name] || "";
    const error = hasError(field);
    const isFullWidth = field.type === "textarea" || field.type === "checkbox";

    return (
      <div
        key={field.name}
        className={`portal-form__field ${isFullWidth ? "portal-form__field--full" : ""}`}
      >
        {field.type === "checkbox" ? (
          <label className="portal-form__checkbox-label">
            <input
              type="checkbox"
              checked={value === "true"}
              onChange={(e) => {
                updateField(field.name, e.target.checked ? "true" : "false");
                touchField(field.name);
              }}
              className={`portal-form__checkbox ${error ? "portal-form__input--error" : ""}`}
            />
            <span className="portal-form__checkbox-text">
              {field.label}
              {field.mandatory && <span className="portal-form__required">*</span>}
            </span>
          </label>
        ) : (
          <>
            <label className="portal-form__label">
              {field.label}
              {field.mandatory && <span className="portal-form__required">*</span>}
            </label>
            {renderInput(field, value, error)}
          </>
        )}
      </div>
    );
  }

  /* ─── Render: Input element based on type ─── */
  function renderInput(field: FormField, value: string, error: boolean) {
    const errorClass = error ? "portal-form__input--error" : "";

    switch (field.type) {
      case "text":
      case "email":
        return (
          <input
            type={field.type}
            className={`portal-form__input ${errorClass}`}
            value={value}
            onChange={(e) => updateField(field.name, e.target.value)}
            onBlur={() => touchField(field.name)}
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        );

      case "textarea":
        return (
          <textarea
            className={`portal-form__input portal-form__textarea ${errorClass}`}
            value={value}
            onChange={(e) => updateField(field.name, e.target.value)}
            onBlur={() => touchField(field.name)}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            rows={3}
          />
        );

      case "select":
        return (
          <select
            className={`portal-form__input portal-form__select ${errorClass}`}
            value={value}
            onChange={(e) => {
              updateField(field.name, e.target.value);
              touchField(field.name);
            }}
            onBlur={() => touchField(field.name)}
          >
            <option value="">-- Select --</option>
            {(field.choices || []).map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        );

      case "boolean_select":
        return (
          <select
            className={`portal-form__input portal-form__select ${errorClass}`}
            value={value}
            onChange={(e) => {
              updateField(field.name, e.target.value);
              touchField(field.name);
            }}
            onBlur={() => touchField(field.name)}
          >
            <option value="">-- Select --</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        );

      case "reference": {
        const options = referenceData[field.name] || [];
        return (
          <select
            className={`portal-form__input portal-form__select ${errorClass}`}
            value={value}
            onChange={(e) => {
              updateField(field.name, e.target.value);
              touchField(field.name);
            }}
            onBlur={() => touchField(field.name)}
            disabled={loadingRefs && options.length === 0}
          >
            <option value="">
              {loadingRefs && options.length === 0 ? "Loading..." : "-- Select --"}
            </option>
            {options.map((opt) => (
              <option key={opt.sys_id} value={opt.sys_id}>
                {opt.display}
                {opt.extra ? ` (${opt.extra})` : ""}
              </option>
            ))}
          </select>
        );
      }

      default:
        return null;
    }
  }

  /* ─── Render: Form View ─── */
  function renderForm() {
    if (!activeItem) return null;

    return (
      <section className="portal-form">
        <button className="portal-form__back" onClick={goBack} type="button">
          &larr; Back to Services
        </button>

        <div className="portal-form__header">
          <div className={`portal-card__icon portal-card__icon--${activeItem.iconClass}`}>
            {activeItem.icon}
          </div>
          <div>
            <h2 className="portal-form__title">{activeItem.title}</h2>
            <p className="portal-form__subtitle">{activeItem.description}</p>
          </div>
        </div>

        <form className="portal-form__body" onSubmit={handleSubmit} noValidate>
          <div className="portal-form__grid">
            {fields.map((f) => renderField(f))}
          </div>

          <div className="portal-form__actions">
            <button
              type="submit"
              className="portal-btn portal-btn--submit"
              disabled={submitting}
            >
              {submitting ? (
                <span className="portal-form__spinner" />
              ) : (
                "Submit Request"
              )}
            </button>
            <button
              type="button"
              className="portal-btn portal-btn--cancel"
              onClick={goBack}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    );
  }

  /* ─── Render: Success View ─── */
  function renderSuccess() {
    return (
      <section className="portal-form">
        <div className="portal-form__success">
          <div className="portal-form__success-icon">&#10003;</div>
          <h2 className="portal-form__success-title">Request Submitted Successfully</h2>
          <p className="portal-form__success-text">
            Your request has been submitted. Your request number is:
          </p>
          <p className="portal-form__success-number">{requestNumber}</p>
          <button className="portal-btn" onClick={goBack} type="button">
            Back to Services
          </button>
        </div>
      </section>
    );
  }

  /* ─── Render: Recent Applications Widget ─── */
  function renderRecentApplications() {
    const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
      "Pending Dispatch": { bg: "#B8924C", color: "#fff" },
      "Open": { bg: "#034AE8", color: "#fff" },
      "Work in Progress": { bg: "#034AE8", color: "#fff" },
      "Closed Complete": { bg: "#2E7D32", color: "#fff" },
      "Closed Incomplete": { bg: "#C8102E", color: "#fff" },
      "Cancelled": { bg: "#6b6560", color: "#fff" },
    };

    const getAppStatusStyle = (status: string) => {
      return STATUS_COLORS[status] || { bg: "#6b6560", color: "#fff" };
    };

    const formatAppDate = (dateStr: string) => {
      if (!dateStr) return "—";
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    };

    const containerStyle: React.CSSProperties = {
      background: "var(--scis-surface-card)",
      borderRadius: "var(--scis-radius)",
      boxShadow: "var(--scis-shadow-card)",
      padding: "24px 28px",
      marginTop: "24px",
    };

    const headerStyle: React.CSSProperties = {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "16px",
    };

    const titleStyle: React.CSSProperties = {
      fontSize: "16px",
      fontWeight: 600,
      color: "var(--scis-text-primary)",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    };

    const badgeStyle: React.CSSProperties = {
      background: "var(--scis-accent)",
      color: "#fff",
      fontSize: "11px",
      fontWeight: 700,
      borderRadius: "10px",
      padding: "2px 8px",
      minWidth: "20px",
      textAlign: "center",
    };

    const viewAllStyle: React.CSSProperties = {
      fontSize: "13px",
      fontWeight: 600,
      color: "var(--scis-accent)",
      cursor: "pointer",
      background: "none",
      border: "none",
      padding: 0,
    };

    const tableStyle: React.CSSProperties = {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "13px",
    };

    const thStyle: React.CSSProperties = {
      textAlign: "left",
      padding: "8px 12px",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.4px",
      color: "var(--scis-text-secondary)",
      borderBottom: "1px solid var(--scis-border)",
    };

    const tdStyle: React.CSSProperties = {
      padding: "10px 12px",
      color: "var(--scis-text-primary)",
      borderBottom: "1px solid var(--scis-border)",
    };

    return (
      <div style={containerStyle}>
        <div style={headerStyle}>
          <span style={titleStyle}>
            My Recent Applications
            {!recentAppsLoading && (
              <span style={badgeStyle}>{recentApps.length}</span>
            )}
          </span>
          <button
            type="button"
            style={viewAllStyle}
            onClick={() => onNavigate("applications")}
          >
            View All &rarr;
          </button>
        </div>
        {recentAppsLoading ? (
          <div style={{ color: "var(--scis-text-secondary)", fontSize: "13px", padding: "12px 0" }}>
            Loading...
          </div>
        ) : recentApps.length === 0 ? (
          <div style={{ color: "var(--scis-text-secondary)", fontSize: "13px", padding: "12px 0" }}>
            No requests found. Browse services to get started!
          </div>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Request No</th>
                <th style={thStyle}>Service</th>
                <th style={thStyle}>Date</th>
                <th style={{ ...thStyle, textAlign: "right" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentApps.map((app: any) => {
                const statusVal = dv(app.state);
                const sStyle = getAppStatusStyle(statusVal);
                return (
                  <tr key={app.sys_id}>
                    <td style={tdStyle}>{dv(app.request) || "—"}</td>
                    <td style={tdStyle}>{dv(app.cat_item) || "—"}</td>
                    <td style={tdStyle}>{formatAppDate(dv(app.sys_created_on))}</td>
                    <td style={{ ...tdStyle, textAlign: "right" }}>
                      <span style={{
                        display: "inline-block",
                        padding: "3px 10px",
                        borderRadius: "10px",
                        fontSize: "11px",
                        fontWeight: 600,
                        background: sStyle.bg,
                        color: sStyle.color,
                      }}>
                        {statusVal || "—"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    );
  }

  /* ─── Main Render ─── */
  return (
    <>
      <section className="portal-welcome">
        <h1 className="portal-welcome__title">
          Welcome to the Staff Social Club
        </h1>
        <p className="portal-welcome__subtitle">
          Browse our services below and submit a request to get started.
        </p>
      </section>

      {view === "cards" && renderMemberSummary()}
      {view === "cards" && renderCards()}
      {view === "cards" && renderRecentApplications()}
      {view === "form" && renderForm()}
      {view === "success" && renderSuccess()}
    </>
  );
}
