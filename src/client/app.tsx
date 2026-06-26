import React, { useState, useCallback, useEffect } from "react";
import "./styles.css";
import type { NavigateFn } from "./types";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import SplitPane from "./components/SplitPane";
import PostingView from "./components/PostingView";
import ReportsView from "./components/ReportsView";
import HowBuiltView from "./components/HowBuiltView";

interface ViewState {
  view: string;
  recordId: string | null;
  query: string | null;
}

function getViewFromUrl(): ViewState {
  const params = new URLSearchParams(window.location.search);
  return {
    view: params.get("view") || "dashboard",
    recordId: params.get("id") || null,
    query: params.get("query") || null
  };
}

const VIEW_CONFIG: Record<string, { table: string; title: string; columns: string }> = {
  members: {
    table: "x_snc_social_club_member",
    title: "Members",
    columns: "name,member_id,current_status,department,working_location,gym_member"
  },
  events: {
    table: "x_snc_social_club_event",
    title: "Events",
    columns: "event_name,status,capacity,enrollment_start,enrollment_end,event_date"
  },
  applications: {
    table: "x_snc_social_club_application",
    title: "Applications",
    columns: "number,status,event,member,application_date,total_amount"
  },
  posting: {
    table: "x_snc_social_club_posting_log",
    title: "Posting History",
    columns: "post_date,post_id,total_count,total_amount,status"
  }
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(getViewFromUrl);

  const navigateToView: NavigateFn = useCallback((viewName, recordId, opts) => {
    const params = new URLSearchParams({ view: viewName });
    if (recordId) params.set("id", recordId);
    if (opts?.query) params.set("query", opts.query);
    const relativePath = `${window.location.pathname}?${params}`;
    const pageTitle = opts?.title || `SSC Operations - ${viewName}`;
    if (window.self !== window.top) {
      (window as any).CustomEvent.fireTop(
        "magellanNavigator.permalink.set",
        { relativePath, title: pageTitle }
      );
    }
    window.history.pushState({ viewName, recordId }, "", relativePath);
    document.title = pageTitle;
    setCurrentView({ view: viewName, recordId: recordId || null, query: opts?.query || null });
  }, []);

  useEffect(() => {
    const onPop = () => setCurrentView(getViewFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const renderView = () => {
    if (currentView.view === "how-built") {
      return <HowBuiltView />;
    }
    if (currentView.view === "posting") {
      return <PostingView />;
    }
    if (currentView.view === "reports") {
      return <ReportsView />;
    }
    const config = VIEW_CONFIG[currentView.view];
    if (config) {
      return (
        <SplitPane
          table={config.table}
          listTitle={config.title}
          columns={config.columns}
          viewName={currentView.view}
          selectedId={currentView.recordId}
          query={currentView.query}
          navigateToView={navigateToView}
        />
      );
    }
    return <Dashboard navigateToView={navigateToView} />;
  };

  return (
    <div>
      <Header currentView={currentView.view} navigateToView={navigateToView} />
      <main className="scis-content">{renderView()}</main>
    </div>
  );
}
