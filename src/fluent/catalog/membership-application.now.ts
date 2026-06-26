import "@servicenow/sdk/global";
import {
  CatalogItem,
  SelectBoxVariable,
  SingleLineTextVariable,
  EmailVariable,
  YesNoVariable,
  CheckboxVariable,
  CatalogUiPolicy
} from "@servicenow/sdk/core";

export const membershipApplication = CatalogItem({
  $id: Now.ID["x_snc_social_club_membership_application"],
  name: "Staff Social Club - Membership Application",
  shortDescription: "Apply to join the HKJC Staff Social Club",
  description: "Submit an application to become a member of the HKJC Staff Social Club. Requires manager approval.",

  catalogs: ["e0d08b13c3330100c8b837659bba8fb4"],
  categories: [Now.ref("sc_category", "x_snc_social_club_ssc_category")],

  requestMethod: "submit",
  omitPrice: true,
  hideQuantitySelector: true,
  hideAddToCart: true,

  flow: Now.ref("sys_hub_flow", "x_snc_social_club_membership_approval_flow"),
  fulfillmentAutomationLevel: "semiAutomated",
  deliveryTime: { days: 5, hours: 0 },

  variables: {
    employee_no: SingleLineTextVariable({
      question: "Employee Number",
      mandatory: true,
      order: 100
    }),
    full_name: SingleLineTextVariable({
      question: "Full Name",
      mandatory: true,
      order: 200
    }),
    department: SingleLineTextVariable({
      question: "Department",
      mandatory: true,
      order: 300
    }),
    working_location: SingleLineTextVariable({
      question: "Working Location",
      order: 400
    }),
    mobile_number: SingleLineTextVariable({
      question: "Mobile Number",
      mandatory: true,
      order: 500
    }),
    private_email: EmailVariable({
      question: "Private Email",
      mandatory: true,
      order: 600
    }),
    membership_type: SelectBoxVariable({
      question: "Membership Type",
      choices: {
        individual: { label: "Individual", sequence: 1 },
        family: { label: "Family", sequence: 2 }
      },
      mandatory: true,
      order: 700
    }),
    class_code: SelectBoxVariable({
      question: "Class Code",
      choices: {
        staff: { label: "Staff", sequence: 1 },
        contract: { label: "Contract", sequence: 2 },
        part_time: { label: "Part Time", sequence: 3 }
      },
      mandatory: true,
      order: 800
    }),
    gym_membership: YesNoVariable({
      question: "Gym Membership",
      order: 900
    }),
    gym_location: SelectBoxVariable({
      question: "Gym Location",
      choices: {
        hv: { label: "Happy Valley", sequence: 1 },
        st: { label: "Sha Tin", sequence: 2 }
      },
      order: 1000
    }),
    declaration_agree: CheckboxVariable({
      question: "I declare that the above information is true and correct, and I agree to abide by the Staff Social Club rules and regulations.",
      selectionRequired: true,
      order: 1100
    })
  }
});

// UI Policy: Show gym_location only when gym_membership = yes
export const gymLocationPolicy = CatalogUiPolicy({
  $id: Now.ID["x_snc_social_club_gym_location_policy"],
  shortDescription: "Show gym location when gym membership is yes",
  catalogItem: membershipApplication,
  catalogCondition: `${membershipApplication.variables.gym_membership}=true^EQ`,
  onLoad: true,
  reverseIfFalse: true,
  actions: [
    {
      variableName: membershipApplication.variables.gym_location,
      visible: true,
      mandatory: true
    }
  ]
});
