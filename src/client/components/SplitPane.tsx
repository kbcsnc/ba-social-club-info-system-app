import React from "react";
import { NowRecordListConnected } from "@servicenow/react-components/NowRecordListConnected";
import { RecordProvider } from "@servicenow/react-components/RecordContext";
import { FormActionBar } from "@servicenow/react-components/FormActionBar";
import { FormColumnLayout } from "@servicenow/react-components/FormColumnLayout";
import type { NavigateFn } from "../types";

interface SplitPaneProps {
  table: string;
  listTitle: string;
  columns: string;
  viewName: string;
  selectedId: string | null;
  query?: string | null;
  navigateToView: NavigateFn;
}

export default function SplitPane({
  table,
  listTitle,
  columns,
  viewName,
  selectedId,
  query,
  navigateToView
}: SplitPaneProps) {
  const handleRowClick = (e: any) => {
    navigateToView(viewName, e.detail.payload.sys_id);
  };

  const handleNew = () => {
    navigateToView(viewName, "-1");
  };

  const handleCloseDetail = () => {
    navigateToView(viewName);
  };

  const detailHeaderStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "36px",
    padding: "0 12px",
    borderBottom: "1px solid #e0e0e0",
    background: "#fafafa",
    flexShrink: 0
  };

  const detailHeaderTextStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 600,
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: "0.3px"
  };

  const closeButtonStyle: React.CSSProperties = {
    width: "24px",
    height: "24px",
    border: "1px solid #e0e0e0",
    borderRadius: "4px",
    background: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    color: "#555"
  };

  const hidePreviewStyle = `
    [aria-label="Open preview"],
    [aria-label="Preview"],
    [aria-label="Info"],
    now-popover,
    .now-popover,
    now-record-list-connected-popover,
    .now-record-list-connected-popover,
    now-record-list-connected now-button-iconic[aria-label],
    .sn-list-row-info-button,
    .list-row-info-btn,
    button[class*="info"],
    button[class*="preview"],
    .now-record-list-connected .row-info-button,
    .now-record-list-connected .cell-info-button,
    now-record-list-connected .now-record-list__info-button,
    [data-test-id="info-button"] {
      display: none !important;
      visibility: hidden !important;
      width: 0 !important;
      height: 0 !important;
      overflow: hidden !important;
      pointer-events: none !important;
    }
  `;

  if (!selectedId) {
    return (
      <div className="scis-list-full">
        <style>{hidePreviewStyle}</style>
        <NowRecordListConnected
          table={table}
          listTitle={listTitle}
          columns={columns}
          onRowClicked={handleRowClick}
          onNewActionClicked={handleNew}
          limit={25}
          {...({ sysparmDisplayValue: true, hasInfoButton: false, ...(query ? { query } : {}) } as any)}
        />
      </div>
    );
  }

  return (
    <div className="scis-split">
      <style>{hidePreviewStyle}</style>
      <div className="scis-split__list">
        <NowRecordListConnected
          table={table}
          listTitle={listTitle}
          columns={columns}
          onRowClicked={handleRowClick}
          onNewActionClicked={handleNew}
          limit={25}
          {...({ sysparmDisplayValue: true, hasInfoButton: false, ...(query ? { query } : {}) } as any)}
        />
      </div>
      <div className="scis-split__detail">
        <div style={detailHeaderStyle}>
          <span style={detailHeaderTextStyle}>Record Detail</span>
          <button
            type="button"
            style={closeButtonStyle}
            onClick={handleCloseDetail}
            title="Close detail"
            aria-label="Close detail pane"
          >
            ✕
          </button>
        </div>
        <RecordProvider key={selectedId} table={table} sysId={selectedId} isReadOnly={false}>
          <FormActionBar />
          <FormColumnLayout />
        </RecordProvider>
      </div>
    </div>
  );
}
