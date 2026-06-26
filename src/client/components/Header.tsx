import React from "react";
import type { NavigateFn } from "../types";

interface HeaderProps {
  currentView: string;
  navigateToView: NavigateFn;
}

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "members", label: "Members" },
  { id: "events", label: "Events" },
  { id: "applications", label: "Applications" },
  { id: "posting", label: "Posting" },
  { id: "reports", label: "Reports" }
];

const PORTAL_URL = "/x_snc_social_club_ssc_portal.do";

export default function Header({ currentView, navigateToView }: HeaderProps) {
  function openPortal() {
    if (window.self !== window.top) {
      window.open(PORTAL_URL, "_blank");
    } else {
      window.open(PORTAL_URL, "_blank");
    }
  }

  const isHowBuiltActive = currentView === "how-built";

  return (
    <header className="scis-header">
      <div className="scis-header__brand">
        <img src="/hkjc_icon_only.png" alt="HKJC Logo" style={{ height: '28px', width: 'auto', borderRadius: '4px', marginRight: '6px' }} />
        <span className="scis-header__brand-accent" />
        SCIS
      </div>
      <nav className="scis-header__nav">
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.id ||
            (item.id === "dashboard" && currentView === "dashboard");
          const cls = `scis-header__nav-item${isActive ? " scis-header__nav-item--active" : ""}`;
          return (
            <span
              key={item.id}
              className={cls}
              role="button"
              tabIndex={0}
              onClick={() => navigateToView(item.id)}
              onKeyDown={(e) => { if (e.key === "Enter") navigateToView(item.id); }}
            >
              {item.label}
            </span>
          );
        })}
        <span
          className="scis-header__nav-item scis-header__nav-item--portal"
          role="button"
          tabIndex={0}
          onClick={openPortal}
          onKeyDown={(e) => { if (e.key === "Enter") openPortal(); }}
        >
          Member Portal
        </span>
        <span style={{ flex: 1 }} />
        <span
          className={`scis-header__nav-item scis-header__nav-item--how-built${isHowBuiltActive ? " scis-header__nav-item--active" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => navigateToView("how-built")}
          onKeyDown={(e) => { if (e.key === "Enter") navigateToView("how-built"); }}
          style={{
            color: isHowBuiltActive ? "#FFFFFF" : "rgba(255,220,150,0.9)",
            fontWeight: 600,
          }}
        >
          🛠️ How was it built?
        </span>
      </nav>
    </header>
  );
}
