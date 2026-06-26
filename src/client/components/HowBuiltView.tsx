import React from "react";

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 24px",
    fontFamily: "inherit",
  } as React.CSSProperties,
  section: {
    marginBottom: "48px",
  } as React.CSSProperties,
  sectionHeader: {
    fontSize: "24px",
    fontWeight: 700,
    color: "var(--scis-text-primary)",
    margin: "0 0 24px",
    paddingLeft: "16px",
    borderLeft: "4px solid var(--scis-accent)",
    lineHeight: 1.4,
  } as React.CSSProperties,
  table: {
    width: "100%",
    borderCollapse: "separate" as const,
    borderSpacing: 0,
    borderRadius: "var(--scis-radius)",
    overflow: "hidden",
    boxShadow: "var(--scis-shadow-card)",
    fontSize: "13px",
  } as React.CSSProperties,
  th: {
    background: "var(--scis-header-bg)",
    color: "#FFFFFF",
    padding: "12px 16px",
    textAlign: "left" as const,
    fontWeight: 600,
    fontSize: "12px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.04em",
  } as React.CSSProperties,
  td: {
    padding: "12px 16px",
    borderBottom: "1px solid var(--scis-divider)",
    color: "var(--scis-text-primary)",
    lineHeight: 1.5,
  } as React.CSSProperties,
  rowEven: {
    background: "var(--scis-surface-card)",
  } as React.CSSProperties,
  rowOdd: {
    background: "var(--scis-surface-primary)",
  } as React.CSSProperties,
  personaGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
  } as React.CSSProperties,
  personaCard: {
    background: "var(--scis-surface-card)",
    borderRadius: "var(--scis-radius)",
    padding: "24px",
    boxShadow: "var(--scis-shadow-card)",
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
  } as React.CSSProperties,
  personaName: {
    fontSize: "16px",
    fontWeight: 700,
    color: "var(--scis-text-primary)",
    margin: 0,
  } as React.CSSProperties,
  personaRole: {
    fontSize: "12px",
    fontFamily: "'SF Mono', 'Fira Code', monospace",
    color: "var(--scis-text-secondary)",
    background: "var(--scis-surface-primary)",
    padding: "3px 8px",
    borderRadius: "4px",
    display: "inline-block",
  } as React.CSSProperties,
  personaAccess: {
    fontSize: "13px",
    color: "var(--scis-text-secondary)",
    fontWeight: 500,
  } as React.CSSProperties,
  personaDesc: {
    fontSize: "13px",
    color: "var(--scis-text-primary)",
    margin: 0,
    lineHeight: 1.5,
  } as React.CSSProperties,
  actCard: {
    background: "var(--scis-surface-card)",
    borderRadius: "var(--scis-radius)",
    padding: "24px",
    boxShadow: "var(--scis-shadow-card)",
    marginBottom: "16px",
  } as React.CSSProperties,
  actHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  } as React.CSSProperties,
  actTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "var(--scis-text-primary)",
    margin: 0,
  } as React.CSSProperties,
  actTime: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#FFFFFF",
    background: "var(--scis-accent)",
    padding: "4px 10px",
    borderRadius: "12px",
  } as React.CSSProperties,
  actSteps: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  } as React.CSSProperties,
  actStep: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    fontSize: "13px",
    color: "var(--scis-text-primary)",
    lineHeight: 1.5,
  } as React.CSSProperties,
  stepNumber: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    background: "var(--scis-surface-primary)",
    border: "1px solid var(--scis-accent)",
    color: "var(--scis-accent)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 700,
    flexShrink: 0,
  } as React.CSSProperties,
};

const PROMPTS_DATA = [
  { num: 1, summary: "\"Create a Social Club Information System app to manage membership, events, applications, and financial posting for the HKJC Staff Social Club\"", produced: "Core tables (Member, Event, Application, Fee Schedule, Posting Log, Charge Detail, Member Card, HCMS Staff), roles, ACLs" },
  { num: 2, summary: "\"Build an operations dashboard with KPIs, member distribution, application pipeline charts, and drill-down capabilities\"", produced: "SSC Operations UI Page (React SPA) with Dashboard, SplitPane list views, Reports, Posting engine" },
  { num: 3, summary: "\"Create a member self-service portal with digital member card, event browsing, service catalog forms, and application tracking\"", produced: "SSC Portal UI Page with MemberCard, EventsView, ServicesView, ApplicationsView" },
  { num: 4, summary: "\"Build a posting engine that processes subscriptions, gym fees, and event charges — generating bank files in CMB Wing Lung fixed-width format\"", produced: "REST API, PostingEngine, FeeResolver, EligibilityChecker, BankFileFormatter script includes" },
  { num: 5, summary: "\"Create service catalog items for Membership Application, Event Registration, and Member Card Request with form variables\"", produced: "3 catalog items with variables, category" },
  { num: 6, summary: "\"Add Flow Designer flows for application notifications, event publishing, member status watching, and membership approval\"", produced: "4 flows with triggers and actions" },
  { num: 7, summary: "\"Build a workspace experience called Social Club Workspace to manage all social club requests with menu lists and dashboard\"", produced: "Workspace with UxListMenuConfig (5 categories), PAR Dashboard (4 charts + list), ACL" },
  { num: 8, summary: "\"Show universal catalog requests with REQ numbers across all services in the portal\"", produced: "Rewrote ApplicationsView + ServicesView widget to query sc_req_item" },
];

const PERSONAS = [
  { name: "Club Member", role: "x_snc_social_club.member", access: "SSC Portal only", desc: "Browse events, register, track applications", color: "#27AE60" },
  { name: "Club Staff", role: "x_snc_social_club.scis_user", access: "SSC Operations + Workspace", desc: "Manage members, events, applications", color: "#3498DB" },
  { name: "Finance Officer", role: "x_snc_social_club.poster", access: "SSC Operations (Posting)", desc: "Run posting cycles, generate bank files", color: "#F2994A" },
  { name: "System Admin", role: "x_snc_social_club.admin", access: "Full access", desc: "Configure app, manage roles", color: "#C8102E" },
];

const CAPABILITIES_DATA = [
  { capability: "UI Pages (React)", component: "sys_ui_page", built: "SSC Operations (staff dashboard), SSC Portal (member self-service)" },
  { capability: "Workspace", component: "sys_ux_page_registry + PAR Dashboard", built: "Social Club Workspace with list navigation, charts, record management" },
  { capability: "Service Catalog", component: "sc_cat_item + variables", built: "3 catalog items: Membership Application, Event Registration, Member Card Request" },
  { capability: "Flow Designer", component: "sys_hub_flow", built: "4 flows: Application notifications, Event publish, Member status watcher, Membership approval" },
  { capability: "Scripted REST API", component: "sys_ws_definition", built: "Posting API (/api/x_snc_social_club/posting/*)" },
  { capability: "Script Includes", component: "sys_script_include", built: "5 server-side classes" },
  { capability: "Business Rules", component: "sys_script", built: "4 rules" },
  { capability: "Tables", component: "sys_db_object", built: "10 custom tables with relationships" },
  { capability: "Roles & ACLs", component: "sys_user_role + sys_security_acl", built: "4 roles, 6 ACL sets" },
  { capability: "Demo Data", component: "Fluent Record()", built: "41 members, 8 events, 34 applications" },
];

export default function HowBuiltView() {
  return (
    <div style={styles.container}>
      {/* Section 1: Prompts */}
      <section style={styles.section}>
        <h2 style={styles.sectionHeader}>📋 High-Level Prompts Used</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={{ ...styles.th, width: "36px" }}>#</th>
              <th style={styles.th}>Prompt Summary</th>
              <th style={{ ...styles.th, width: "30%" }}>What it produced</th>
            </tr>
          </thead>
          <tbody>
            {PROMPTS_DATA.map((row, i) => (
              <tr key={row.num} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                <td style={{ ...styles.td, fontWeight: 700, color: "var(--scis-accent)" }}>{row.num}</td>
                <td style={{ ...styles.td, fontSize: "12px" }}>{row.summary}</td>
                <td style={styles.td}>{row.produced}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Section 2: Personas */}
      <section style={styles.section}>
        <h2 style={styles.sectionHeader}>🎯 Target Audience &amp; Personas</h2>
        <div style={styles.personaGrid}>
          {PERSONAS.map((p) => (
            <div key={p.name} style={{ ...styles.personaCard, borderTop: `4px solid ${p.color}` }}>
              <h3 style={styles.personaName}>{p.name}</h3>
              <span style={styles.personaRole}>{p.role}</span>
              <span style={styles.personaAccess}>{p.access}</span>
              <p style={styles.personaDesc}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Product Capabilities */}
      <section style={styles.section}>
        <h2 style={styles.sectionHeader}>🧩 Product Capabilities Used</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Capability</th>
              <th style={styles.th}>ServiceNow Component</th>
              <th style={styles.th}>What We Built</th>
            </tr>
          </thead>
          <tbody>
            {CAPABILITIES_DATA.map((row, i) => (
              <tr key={row.capability} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
                <td style={{ ...styles.td, fontWeight: 600 }}>{row.capability}</td>
                <td style={{ ...styles.td, fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: "12px" }}>{row.component}</td>
                <td style={styles.td}>{row.built}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Section 4: Data Model */}
      <section style={styles.section}>
        <h2 style={styles.sectionHeader}>🗄️ Data Model</h2>
        <img src="scis_er_diagram.png" style={{ width: '100%', maxWidth: '1000px', borderRadius: '8px', border: '1px solid var(--scis-border, #e0e0e0)' }} alt="SCIS Entity Relationship Diagram" />
      </section>

      {/* Section 5: Step-by-Step Demo Guide */}
      <section style={styles.section}>
        <h2 style={styles.sectionHeader}>📖 Step-by-Step Demo Guide</h2>

        {/* Pre-Demo Checklist */}
        <div style={{ ...styles.actCard, borderLeft: '4px solid #6c757d', marginBottom: '24px' }}>
          <h3 style={{ ...styles.actTitle, marginBottom: '12px' }}>✅ Pre-Demo Checklist</h3>
          <ul style={{ margin: 0, padding: '0 0 0 20px', fontSize: '13px', lineHeight: 1.8, color: 'var(--scis-text-primary)' }}>
            <li>Login as <strong>kb.cheung</strong> (has all roles for full demo)</li>
            <li>Clear browser cache / incognito recommended</li>
            <li>Pre-open 3 tabs: <strong>Portal</strong> (ssc_portal.do), <strong>Operations</strong> (ssc_operations.do), <strong>Workspace</strong> (Social Club Workspace)</li>
            <li>Verify demo data loaded: 41 members, 8 events, 34 applications</li>
            <li>Confirm fee_schedule has records for subscription, gymnasium, event fees</li>
          </ul>
        </div>

        {/* Act 1: Member Self-Service */}
        <div style={{ ...styles.actCard, borderLeft: '4px solid #3498DB' }}>
          <div style={styles.actHeader}>
            <h3 style={styles.actTitle}>🔵 Act 1: Member Self-Service</h3>
            <span style={styles.actTime}>8 min</span>
          </div>
          <ol style={styles.actSteps}>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>1</span>
              <span><strong>Portal Home</strong> — Show the member card with flip animation. Point out the digital member ID, QR code, membership tier, and status badge. Note the "Recent Applications" widget below.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>2</span>
              <span><strong>Click Events</strong> — Browse the event cards. Show date badges, capacity indicators, and venue details. Point out published vs. draft status.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>3</span>
              <span><strong>Click "Register →" on "Wine Tasting Evening"</strong> — This opens the service catalog Event Registration form.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>4</span>
              <span>
                <strong>Fill in the registration form:</strong>
                <div style={{ marginTop: '8px', padding: '12px 16px', background: 'var(--scis-surface-primary)', borderRadius: '6px', border: '1px solid var(--scis-divider)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '6px 12px', fontSize: '12px' }}>
                    <span style={{ fontWeight: 600 }}>Member:</span>
                    <span style={{ fontStyle: 'italic', color: 'var(--scis-text-secondary)' }}>auto-populated (KB Cheung)</span>
                    <span style={{ fontWeight: 600 }}>Event:</span>
                    <span style={{ fontStyle: 'italic', color: 'var(--scis-text-secondary)' }}>auto-populated (Wine Tasting Evening)</span>
                    <span style={{ fontWeight: 600 }}>Number of Tickets:</span>
                    <span><strong style={{ color: 'var(--scis-accent)' }}>2</strong></span>
                    <span style={{ fontWeight: 600 }}>Dietary Requirements:</span>
                    <span><strong style={{ color: 'var(--scis-accent)' }}>"No shellfish, vegetarian option for 1 guest"</strong></span>
                    <span style={{ fontWeight: 600 }}>Special Requests:</span>
                    <span><strong style={{ color: 'var(--scis-accent)' }}>"Window seat preferred"</strong></span>
                  </div>
                </div>
              </span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>5</span>
              <span><strong>Submit</strong> — Note the REQ number generated (e.g. REQ0010045). Explain this creates an sc_req_item linked to the event.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>6</span>
              <span><strong>Navigate to My Applications</strong> — Show the new request appears with REQ number, status badge ("Open"), and event name. Demonstrate the universal catalog view.</span>
            </li>
          </ol>
        </div>

        {/* Act 2: Staff Operations */}
        <div style={{ ...styles.actCard, borderLeft: '4px solid #27AE60' }}>
          <div style={styles.actHeader}>
            <h3 style={styles.actTitle}>🟢 Act 2: Staff Operations</h3>
            <span style={styles.actTime}>7 min</span>
          </div>
          <ol style={styles.actSteps}>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>1</span>
              <span><strong>Switch to Operations tab → Dashboard</strong> — Show the 4 KPI tiles: Total Members, Active Events, Pending Applications, Last Posting Amount.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>2</span>
              <span><strong>Member Distribution chart</strong> — Hover over the bar chart. Show breakdown by status (Normal, Absent, Resigned, etc.).</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>3</span>
              <span><strong>Click "Normal" bar</strong> — Drills down to the Members list view filtered to Normal status. Explain SplitPane interaction.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>4</span>
              <span><strong>Click any member</strong> — Show the detail pane with member info, card details, and related applications.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>5</span>
              <span><strong>Navigate to Events</strong> — Show the 8 events list with status, date, capacity columns.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>6</span>
              <span><strong>Click "Annual Spring Dinner 2026"</strong> — Show event details, enrollment count, and capacity management.</span>
            </li>
          </ol>
        </div>

        {/* Act 3: Financial Operations */}
        <div style={{ ...styles.actCard, borderLeft: '4px solid #F2994A' }}>
          <div style={styles.actHeader}>
            <h3 style={styles.actTitle}>🟠 Act 3: Financial Operations — Posting Engine</h3>
            <span style={styles.actTime}>7 min</span>
          </div>

          {/* CRITICAL PREREQUISITES BOX */}
          <div style={{
            margin: '0 0 20px',
            padding: '20px',
            background: '#FFF8F0',
            border: '2px solid #E74C3C',
            borderRadius: '8px',
            fontSize: '13px',
            lineHeight: 1.7,
          }}>
            <h4 style={{ margin: '0 0 12px', fontSize: '15px', color: '#C0392B', fontWeight: 700 }}>⚠️ POSTING PREREQUISITES — READ BEFORE DEMO</h4>
            <p style={{ margin: '0 0 12px', color: '#333' }}>The posting engine checks these conditions for <strong>EACH</strong> member:</p>
            <ol style={{ margin: '0 0 16px', paddingLeft: '20px', color: '#333' }}>
              <li><code>current_status = "normal"</code> ✓ (25 members have this)</li>
              <li><code>manual_card ≠ true</code> ✓ (most members pass — C00011 and H00023 are skipped)</li>
              <li><code>subscription_paid_through &lt; posting date</code> ⚠️ <strong>DEMO DATA STARTS AT 2025-12-31</strong></li>
              <li>Has active primary card (<code>holder_no = "01"</code>) in member_card table</li>
            </ol>
            <div style={{
              padding: '12px 16px',
              background: '#FDEDEC',
              borderRadius: '6px',
              border: '1px solid #E74C3C',
              marginBottom: '12px',
            }}>
              <p style={{ margin: '0 0 4px', fontWeight: 700, fontSize: '14px', color: '#C0392B' }}>→ USE POSTING DATE: <code style={{ fontSize: '15px', background: '#fff', padding: '2px 6px', borderRadius: '3px' }}>2026-01-15</code></p>
              <p style={{ margin: 0, color: '#666' }}>(or any date AFTER 2025-12-31)</p>
            </div>
            <p style={{ margin: '0 0 8px', color: '#C0392B', fontWeight: 600 }}>→ If you use a date ≤ 2025-12-31, posting returns 0 records!</p>
            <div style={{ marginTop: '12px', padding: '12px', background: '#F9F9F9', borderRadius: '4px', border: '1px solid #ddd' }}>
              <p style={{ margin: '0 0 6px', fontWeight: 600, color: '#333' }}>If posting still returns 0:</p>
              <ul style={{ margin: 0, paddingLeft: '18px', color: '#555' }}>
                <li>You may have already posted for this date — try the next month (e.g. <code>2026-02-15</code>, <code>2026-03-15</code>)</li>
                <li>Check <code>member_card</code> table has records with <code>holder_no="01"</code> and <code>card_status="active"</code></li>
                <li>Verify <code>fee_schedule</code> has a record for <code>fee_type</code> matching the posting type</li>
                <li><strong>To reset demo data:</strong> Reinstall the app from Build Agent — this resets all <code>subscription_paid_through</code> back to <code>2025-12-31</code></li>
              </ul>
            </div>
          </div>

          <ol style={styles.actSteps}>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>1</span>
              <span><strong>Click "Posting" in sidebar</strong> — Show the Posting view with action cards.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>2</span>
              <span><strong>Click "Post Subscriptions"</strong> — The posting dialog appears.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>3</span>
              <span><strong>Set date to: <code style={{ background: '#FEF3CD', padding: '2px 6px', borderRadius: '3px', fontWeight: 700 }}>2026-01-15</code></strong> — MUST be after 2025-12-31 (all members have subscription_paid_through = 2025-12-31).</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>4</span>
              <span><strong>Click "Confirm"</strong> — Green banner shows count and total amount. Explain: engine found eligible members, resolved fees from fee_schedule, created charge_detail records.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>5</span>
              <span><strong>Explain the engine logic:</strong> EligibilityChecker filters → FeeResolver looks up amounts → PostingEngine creates posting_log + charge_details → BankFileFormatter generates CMB Wing Lung file.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>6</span>
              <span><strong>Click "Post Gymnasium"</strong> — Set same date (<code>2026-01-15</code>). Confirm. Show a second posting log entry.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>7</span>
              <span><strong>Show Posting History</strong> — New rows appear with posting_date, record_count, total_amount, and status.</span>
            </li>
          </ol>

          {/* Event Posting Prerequisites */}
          <div style={{
            marginTop: '20px',
            padding: '16px',
            background: '#FFF8F0',
            border: '1px solid #F2994A',
            borderRadius: '8px',
            fontSize: '13px',
            lineHeight: 1.7,
          }}>
            <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#D35400', fontWeight: 700 }}>📌 Event Posting Prerequisites</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', color: '#555' }}>
              <li>Application must have <code>status = "confirm"</code></li>
              <li>Application must have <code>posted = false</code></li>
              <li>The demo data has ~14 confirmed applications ready to post</li>
            </ul>
          </div>
        </div>

        {/* Act 4: Workspace Experience */}
        <div style={{ ...styles.actCard, borderLeft: '4px solid #8E44AD' }}>
          <div style={styles.actHeader}>
            <h3 style={styles.actTitle}>🟣 Act 4: Workspace Experience</h3>
            <span style={styles.actTime}>5 min</span>
          </div>
          <ol style={styles.actSteps}>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>1</span>
              <span><strong>Switch to Workspace tab</strong> — Open the Social Club Workspace.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>2</span>
              <span><strong>Dashboard</strong> — Show 4 charts (Member Distribution, Application Pipeline, Events by Status, Monthly Posting Totals) + the recent records list widget.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>3</span>
              <span><strong>Left nav → Social Requests &gt; All</strong> — Show the configurable list with filters and column sorting.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>4</span>
              <span><strong>Members &gt; Active</strong> — Show the 25 active members with inline status indicators.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>5</span>
              <span><strong>Click any record</strong> — Show the standard workspace form layout with related lists, activity stream, and field-level security.</span>
            </li>
          </ol>
        </div>

        {/* Act 5: Wrap-Up */}
        <div style={{ ...styles.actCard, borderLeft: '4px solid #6c757d' }}>
          <div style={styles.actHeader}>
            <h3 style={styles.actTitle}>⚫ Act 5: Wrap-Up</h3>
            <span style={styles.actTime}>3 min</span>
          </div>
          <ol style={styles.actSteps}>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>1</span>
              <span><strong>Key differentiators:</strong> 8 natural-language prompts → full production app. Fluent DSL for type-safe metadata. Multi-experience: Portal (members) + Operations (staff) + Workspace (platform-native).</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>2</span>
              <span><strong>Architecture highlight:</strong> 10 custom tables, 4 roles, ACL-controlled access, REST API for financial engine, Flow Designer for automation — all generated from conversational prompts.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>3</span>
              <span><strong>Extensibility:</strong> Additional flows, catalog items, integrations (e.g., payment gateway, email notifications) can be added using the same prompt-driven approach.</span>
            </li>
            <li style={styles.actStep}>
              <span style={styles.stepNumber}>4</span>
              <span><strong>Closing statement:</strong> "This demonstrates how ServiceNow's AI-assisted development can accelerate app creation from concept to production — what used to take weeks now takes hours."</span>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
