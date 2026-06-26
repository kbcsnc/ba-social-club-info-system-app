import "@servicenow/sdk/global";
import { Table, StringColumn, IntegerColumn, BooleanColumn, ReferenceColumn, DateColumn, DateTimeColumn } from "@servicenow/sdk/core";

export const x_snc_social_club_event = Table({
  name: "x_snc_social_club_event",
  label: "Event",
  display: "event_name",
  allow_web_service_access: true,
  audit: true,
  auto_number: {
    prefix: "EVT",
    number: 1000,
    number_of_digits: 7,
  },
  schema: {
    event_name: StringColumn({
      label: "Event Name",
      maxLength: 200,
      mandatory: true,
    }),
    description: StringColumn({
      label: "Description",
      maxLength: 4000,
    }),
    capacity: IntegerColumn({
      label: "Capacity",
    }),
    status: StringColumn({
      label: "Status",
      maxLength: 20,
      choices: {
        draft: { label: "Draft", sequence: 0 },
        published: { label: "Published", sequence: 1 },
        unpublished: { label: "Unpublished", sequence: 2 },
        closed: { label: "Closed", sequence: 3 },
      },
      dropdown: "dropdown_without_none",
      default: "draft",
    }),
    enrollment_start: DateTimeColumn({
      label: "Enrollment Start",
    }),
    enrollment_end: DateTimeColumn({
      label: "Enrollment End",
    }),
    settle_date: DateColumn({
      label: "Settlement Date",
    }),
    event_date: DateColumn({
      label: "Event Date",
    }),
    remark: StringColumn({
      label: "Remark",
      maxLength: 1000,
    }),
    declaration: StringColumn({
      label: "Declaration",
      maxLength: 2000,
    }),
    is_fitness_class: BooleanColumn({
      label: "Fitness Class",
      default: false,
    }),
    catalog_item: ReferenceColumn({
      label: "Generated Catalog Item",
      referenceTable: "sc_cat_item",
    }),
  },
});
