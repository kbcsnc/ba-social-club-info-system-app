import "@servicenow/sdk/global";
import { Table, StringColumn, ReferenceColumn, DecimalColumn, DateColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_charge_detail = Table({
  name: "x_snc_social_club_charge_detail",
  label: "Charge Detail",
  allow_web_service_access: true,
  schema: {
    bill_date: DateColumn({
      label: "Bill Date",
      mandatory: true,
    }),
    charge_type: StringColumn({
      label: "Charge Type",
      maxLength: 1,
      mandatory: true,
      choices: {
        m: { label: "M - Monthly Subscription", sequence: 0 },
        c: { label: "C - Card Issue", sequence: 1 },
        g: { label: "G - Gymnasium", sequence: 2 },
        b: { label: "B - Dependent Card", sequence: 3 },
        p: { label: "P - Penalty", sequence: 4 },
        s: { label: "S - Event", sequence: 5 },
      },
      dropdown: "dropdown_without_none",
    }),
    member: ReferenceColumn({
      label: "Member",
      referenceTable: "x_snc_social_club_member",
      mandatory: true,
    }),
    holder_no: StringColumn({
      label: "Holder No",
      maxLength: 2,
    }),
    card_last_four: StringColumn({
      label: "Card Last 4 Digits",
      maxLength: 4,
    }),
    card_token: StringColumn({
      label: "Card Token",
      maxLength: 40,
    }),
    amount: DecimalColumn({
      label: "Amount",
      mandatory: true,
    }),
    posting_log: ReferenceColumn({
      label: "Posting Log",
      referenceTable: "x_snc_social_club_posting_log",
    }),
  },
});
