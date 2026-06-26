import React from "react";
import ServicesView from "./portal/ServicesView";
import MembershipView from "./portal/MembershipView";
import EventsView from "./portal/EventsView";
import ApplicationsView from "./portal/ApplicationsView";

type PortalView = "services" | "membership" | "events" | "applications";

const NAV_ITEMS: { id: PortalView; label: string }[] = [
  { id: "services", label: "Services" },
  { id: "membership", label: "My Membership" },
  { id: "events", label: "Events" },
  { id: "applications", label: "My Applications" },
];

function getViewFromUrl(): PortalView {
  const params = new URLSearchParams(window.location.search);
  const v = params.get("view");
  if (v === "membership" || v === "events" || v === "applications") return v;
  return "services";
}

export default function PortalApp() {
  const [activeView, setActiveView] = React.useState<PortalView>(getViewFromUrl);

  /* Listen for popstate (browser back/forward) */
  React.useEffect(() => {
    const onPop = () => setActiveView(getViewFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /* Navigate to a view */
  function navigateTo(view: PortalView) {
    const params = new URLSearchParams(window.location.search);
    params.set("view", view);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({ view }, "", newUrl);
    setActiveView(view);
  }

  /* Render the active view */
  function renderView() {
    switch (activeView) {
      case "membership":
        return <MembershipView />;
      case "events":
        return <EventsView onNavigate={(v) => navigateTo(v as PortalView)} />;
      case "applications":
        return <ApplicationsView onNavigate={(v) => navigateTo(v as PortalView)} />;
      case "services":
      default:
        return <ServicesView onNavigate={(v) => navigateTo(v as PortalView)} />;
    }
  }

  return (
    <div>
      <header className="portal-header">
        <div className="portal-header__brand">
          <img src="/hkjc_icon_only.png" alt="HKJC Logo" style={{ height: '28px', width: 'auto', borderRadius: '4px', marginRight: '6px' }} />
          <span className="portal-header__brand-accent"></span>
          Staff Social Club
        </div>
        <nav className="portal-header__nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`portal-header__nav-item ${
                activeView === item.id ? "portal-header__nav-item--active" : ""
              }`}
              onClick={() => navigateTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="portal-content">
        {renderView()}
      </main>
    </div>
  );
}
