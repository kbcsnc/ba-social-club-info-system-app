import "@servicenow/sdk/global";
import { Table, StringColumn, ReferenceColumn, BooleanColumn, DateColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_member = Table({
  name: "x_snc_social_club_member",
  label: "Member",
  display: "member_id",
  allow_web_service_access: true,
  audit: true,
  schema: {
    member_id: StringColumn({
      label: "Member ID",
      maxLength: 6,
      mandatory: true,
    }),
    name: StringColumn({
      label: "Name",
      maxLength: 100,
    }),
    sys_user: ReferenceColumn({
      label: "System User",
      referenceTable: "sys_user",
    }),
    employee_no: StringColumn({
      label: "Employee No",
      maxLength: 10,
    }),
    manual_card: BooleanColumn({
      label: "Manual Card",
      default: false,
    }),
    jc_nexus_user: BooleanColumn({
      label: "JC Nexus App User",
      default: false,
    }),
    class_code: StringColumn({
      label: "Class",
      maxLength: 20,
      choices: {
        staff: { label: "Staff", sequence: 0 },
        contract: { label: "Contract", sequence: 1 },
        part_time: { label: "Part Time", sequence: 2 },
      },
      dropdown: "dropdown_with_none",
    }),
    member_start_date: DateColumn({
      label: "Member Start Date",
      mandatory: true,
    }),
    subscription_start_date: DateColumn({
      label: "Subscription Start Date",
    }),
    subscription_paid_through: DateColumn({
      label: "Subscription Paid Through",
    }),
    termination_date: DateColumn({
      label: "Termination Date",
    }),
    current_status: StringColumn({
      label: "Current Status",
      maxLength: 20,
      mandatory: true,
      choices: {
        normal: { label: "Normal", sequence: 0 },
        pending: { label: "Pending", sequence: 1 },
        cancelled: { label: "Cancelled", sequence: 2 },
        resigned: { label: "Resigned", sequence: 3 },
        terminated: { label: "Terminated", sequence: 4 },
        retired: { label: "Retired", sequence: 5 },
      },
      dropdown: "dropdown_without_none",
      default: "pending",
    }),
    future_status: StringColumn({
      label: "Future Status",
      maxLength: 20,
      choices: {
        normal: { label: "Normal", sequence: 0 },
        pending: { label: "Pending", sequence: 1 },
        cancelled: { label: "Cancelled", sequence: 2 },
        resigned: { label: "Resigned", sequence: 3 },
        terminated: { label: "Terminated", sequence: 4 },
        retired: { label: "Retired", sequence: 5 },
      },
      dropdown: "dropdown_with_none",
    }),
    status_effective_date: DateColumn({
      label: "Status Effective Date",
    }),
    membership_due_date: DateColumn({
      label: "Membership Due Date",
    }),
    category: StringColumn({
      label: "Category",
      maxLength: 20,
      choices: {
        regular: { label: "Regular", sequence: 0 },
        honorary: { label: "Honorary", sequence: 1 },
        life: { label: "Life", sequence: 2 },
      },
      dropdown: "dropdown_with_none",
      default: "regular",
    }),
    mail_area: StringColumn({
      label: "Mail Area",
      maxLength: 20,
    }),
    member_type: StringColumn({
      label: "Member Type",
      maxLength: 20,
      choices: {
        individual: { label: "Individual", sequence: 0 },
        family: { label: "Family", sequence: 1 },
      },
      dropdown: "dropdown_with_none",
    }),
    remark: StringColumn({
      label: "Remark",
      maxLength: 500,
    }),
    mobile: StringColumn({
      label: "Mobile",
      maxLength: 20,
      attributes: { edge_encryption_enabled: true },
    }),
    private_email: StringColumn({
      label: "Private Email",
      maxLength: 100,
      attributes: { edge_encryption_enabled: true },
    }),
    office_phone: StringColumn({
      label: "Office Phone",
      maxLength: 20,
    }),
    working_location: StringColumn({
      label: "Working Location",
      maxLength: 100,
    }),
    department: StringColumn({
      label: "Department",
      maxLength: 100,
    }),
    gym_member: BooleanColumn({
      label: "Gym Scheme Member",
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
  },
});
