import "@servicenow/sdk/global";
import { Table, StringColumn, DecimalColumn, DateColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_fee_schedule = Table({
  name: "x_snc_social_club_fee_schedule",
  label: "Fee Schedule",
  display: "fee_type",
  allow_web_service_access: true,
  schema: {
    fee_type: StringColumn({
      label: "Fee Type",
      maxLength: 40,
      mandatory: true,
      choices: {
        monthly_subscription: { label: "Monthly Subscription", sequence: 0 },
        gym_member: { label: "Gym Member", sequence: 1 },
        gym_dependent: { label: "Gym Dependent", sequence: 2 },
        gym_non_member_dependent: { label: "Gym Non-Member Dependent", sequence: 3 },
        card_issue: { label: "Card Issue", sequence: 4 },
        dependent_card_issue: { label: "Dependent Card Issue", sequence: 5 },
      },
      dropdown: "dropdown_without_none",
    }),
    amount: DecimalColumn({
      label: "Amount",
      mandatory: true,
    }),
    effective_start: DateColumn({
      label: "Effective Start Date",
      mandatory: true,
    }),
    effective_end: DateColumn({
      label: "Effective End Date",
    }),
  },
});
