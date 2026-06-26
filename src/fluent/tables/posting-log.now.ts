import "@servicenow/sdk/global";
import { Table, StringColumn, IntegerColumn, DecimalColumn, ReferenceColumn, DateColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_posting_log = Table({
  name: "x_snc_social_club_posting_log",
  label: "Posting Log",
  display: "filename",
  allow_web_service_access: true,
  audit: true,
  auto_number: {
    prefix: "POST",
    number: 1000,
    number_of_digits: 7,
  },
  schema: {
    post_date: DateColumn({
      label: "Post Date",
      mandatory: true,
    }),
    version: IntegerColumn({
      label: "Version",
      default: "1",
    }),
    post_id: StringColumn({
      label: "Post ID",
      maxLength: 4,
      mandatory: true,
      choices: {
        subs: { label: "SUBS", sequence: 0 },
        gymn: { label: "GYMN", sequence: 1 },
        evnt: { label: "EVNT", sequence: 2 },
        card: { label: "CARD", sequence: 3 },
        depc: { label: "DEPC", sequence: 4 },
        pnlt: { label: "PNLT", sequence: 5 },
      },
      dropdown: "dropdown_without_none",
    }),
    filename: StringColumn({
      label: "Filename",
      maxLength: 100,
    }),
    posted_by: ReferenceColumn({
      label: "Posted By",
      referenceTable: "sys_user",
    }),
    total_count: IntegerColumn({
      label: "Total Count",
    }),
    total_amount: DecimalColumn({
      label: "Total Amount",
    }),
    status: StringColumn({
      label: "Status",
      maxLength: 20,
      choices: {
        posted: { label: "Posted", sequence: 0 },
        reversed_manual: { label: "Reversed (Manual)", sequence: 1 },
      },
      dropdown: "dropdown_without_none",
      default: "posted",
    }),
  },
});
