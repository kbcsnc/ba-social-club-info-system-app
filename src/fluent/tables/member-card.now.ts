import "@servicenow/sdk/global";
import { Table, StringColumn, ReferenceColumn, BooleanColumn, DateColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_member_card = Table({
  name: "x_snc_social_club_member_card",
  label: "Member Card",
  display: "holder_name",
  allow_web_service_access: true,
  audit: true,
  schema: {
    member: ReferenceColumn({
      label: "Member",
      referenceTable: "x_snc_social_club_member",
      mandatory: true,
    }),
    holder_no: StringColumn({
      label: "Holder No",
      maxLength: 2,
      mandatory: true,
      choices: {
        "01": { label: "01 - Primary", sequence: 0 },
        "03": { label: "03 - Spouse", sequence: 1 },
        "04": { label: "04 - Child 1", sequence: 2 },
        "05": { label: "05 - Child 2", sequence: 3 },
        "07": { label: "07 - Dependent 1", sequence: 4 },
        "08": { label: "08 - Dependent 2", sequence: 5 },
        "09": { label: "09 - Dependent 3", sequence: 6 },
      },
      dropdown: "dropdown_without_none",
      default: "01",
    }),
    issue_no: StringColumn({
      label: "Issue No",
      maxLength: 2,
      mandatory: true,
      default: "01",
    }),
    holder_name: StringColumn({
      label: "Holder Name",
      maxLength: 100,
      mandatory: true,
    }),
    card_last_four: StringColumn({
      label: "Card Last 4 Digits",
      maxLength: 4,
    }),
    card_token: StringColumn({
      label: "Card Token",
      maxLength: 40,
    }),
    card_status: StringColumn({
      label: "Card Status",
      maxLength: 20,
      choices: {
        active: { label: "Active", sequence: 0 },
        inactive: { label: "Inactive", sequence: 1 },
        returned: { label: "Returned", sequence: 2 },
        lost: { label: "Lost", sequence: 3 },
      },
      dropdown: "dropdown_without_none",
      default: "active",
    }),
    issue_date: DateColumn({
      label: "Issue Date",
      mandatory: true,
    }),
    returned_indicator: BooleanColumn({
      label: "Returned",
      default: false,
    }),
    gym_enabled: BooleanColumn({
      label: "Gym Enabled",
      default: false,
    }),
    gym_location: StringColumn({
      label: "Gym Location",
      maxLength: 2,
      choices: {
        hv: { label: "Happy Valley", sequence: 0 },
        st: { label: "Sha Tin", sequence: 1 },
      },
      dropdown: "dropdown_with_none",
    }),
    gym_free_of_charge: BooleanColumn({
      label: "Gym Free of Charge",
      default: false,
    }),
    gym_start_date: DateColumn({
      label: "Gym Start Date",
    }),
    gym_end_date: DateColumn({
      label: "Gym End Date",
    }),
    is_fee: BooleanColumn({
      label: "Fee Applicable",
      default: true,
    }),
    post_date: DateColumn({
      label: "Post Date",
    }),
  },
});
