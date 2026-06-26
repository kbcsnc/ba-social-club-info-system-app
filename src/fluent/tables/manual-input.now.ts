import "@servicenow/sdk/global";
import { Table, StringColumn, DecimalColumn, ReferenceColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_manual_input = Table({
  name: "x_snc_social_club_manual_input",
  label: "Manual Transaction Input",
  allow_web_service_access: true,
  audit: true,
  schema: {
    file_id: StringColumn({
      label: "File ID",
      maxLength: 20,
    }),
    merchant_code: StringColumn({
      label: "Merchant Code",
      maxLength: 4,
      mandatory: true,
    }),
    card_last_four: StringColumn({
      label: "Card Last 4 Digits",
      maxLength: 4,
      mandatory: true,
    }),
    card_token: StringColumn({
      label: "Card Token",
      maxLength: 40,
    }),
    amount: DecimalColumn({
      label: "Amount",
      mandatory: true,
    }),
    updated_by: ReferenceColumn({
      label: "Updated By",
      referenceTable: "sys_user",
    }),
    updated_date: DateTimeColumn({
      label: "Updated Date",
    }),
  },
});
