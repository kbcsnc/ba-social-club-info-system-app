import "./polyfill";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app";
import PortalApp from "./components/PortalApp";

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
          <h2 style={{ color: "#C8102E" }}>SSC - Error</h2>
          <p>{this.state.error.message}</p>
          <pre style={{ fontSize: "12px", whiteSpace: "pre-wrap" }}>
            {this.state.error.stack}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

const isPortalPage = window.location.href.indexOf("ssc_portal") !== -1;

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(
    <ErrorBoundary>
      {isPortalPage ? <PortalApp /> : <App />}
    </ErrorBoundary>
  );
}
