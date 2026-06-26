import "@servicenow/sdk/global";
import { Table, StringColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_applicant = Table({
  name: "x_snc_social_club_applicant",
  label: "Applicant",
  display: "name",
  allow_web_service_access: true,
  schema: {
    employee_no: StringColumn({
      label: "Employee No",
      maxLength: 10,
      mandatory: true,
    }),
    name: StringColumn({
      label: "Name",
      maxLength: 100,
      mandatory: true,
    }),
    department: StringColumn({
      label: "Department",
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
    section: StringColumn({
      label: "Section",
      maxLength: 100,
    }),
    position: StringColumn({
      label: "Position",
      maxLength: 100,
    }),
    award: StringColumn({
      label: "Award",
      maxLength: 200,
    }),
  },
});
