import "@servicenow/sdk/global";
import { Table, StringColumn, DateColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_hcms_staff = Table({
  name: "x_snc_social_club_hcms_staff",
  label: "HCMS Staff",
  display: "name_en",
  allow_web_service_access: true,
  schema: {
    employee_no: StringColumn({
      label: "Employee No",
      maxLength: 10,
      mandatory: true,
    }),
    name_en: StringColumn({
      label: "Name (English)",
      maxLength: 100,
      mandatory: true,
    }),
    department: StringColumn({
      label: "Department",
      maxLength: 100,
    }),
    section: StringColumn({
      label: "Section",
      maxLength: 100,
    }),
    position: StringColumn({
      label: "Position",
      maxLength: 100,
    }),
    sex: StringColumn({
      label: "Sex",
      maxLength: 1,
      choices: {
        m: { label: "Male" },
        f: { label: "Female" },
      },
      dropdown: "dropdown_with_none",
    }),
    date_of_join: DateColumn({
      label: "Date of Join",
    }),
    status: StringColumn({
      label: "HCMS Status",
      maxLength: 20,
      choices: {
        active: { label: "Active", sequence: 0 },
        inactive: { label: "Inactive", sequence: 1 },
        terminated: { label: "Terminated", sequence: 2 },
      },
      dropdown: "dropdown_with_none",
      default: "active",
    }),
    last_sync_date: DateTimeColumn({
      label: "Last Sync Date",
    }),
  },
});
