import "@servicenow/sdk/global";
import {
  CatalogItem,
  ReferenceVariable,
  SelectBoxVariable,
  SingleLineTextVariable,
  MultiLineTextVariable
} from "@servicenow/sdk/core";

export const memberCardRequest = CatalogItem({
  $id: Now.ID["x_snc_social_club_member_card_request"],
  name: "Staff Social Club - Member Card Request",
  shortDescription: "Request a new or replacement member card",
  description: "Request a new member card or replacement for lost/damaged cards.",

  catalogs: ["e0d08b13c3330100c8b837659bba8fb4"],
  categories: [Now.ref("sc_category", "x_snc_social_club_ssc_category")],

  requestMethod: "submit",
  omitPrice: true,
  hideQuantitySelector: true,
  hideAddToCart: true,

  fulfillmentAutomationLevel: "semiAutomated",
  deliveryTime: { days: 10, hours: 0 },

  variables: {
    member_reference: ReferenceVariable({
      question: "Member",
      referenceTable: "x_snc_social_club_member",
      mandatory: true,
      order: 100
    }),
    request_reason: SelectBoxVariable({
      question: "Reason for Request",
      choices: {
        new_card: { label: "New Card", sequence: 1 },
        replacement_lost: { label: "Replacement - Lost", sequence: 2 },
        replacement_damaged: { label: "Replacement - Damaged", sequence: 3 },
        name_change: { label: "Name Change", sequence: 4 }
      },
      mandatory: true,
      order: 200
    }),
    holder_type: SelectBoxVariable({
      question: "Card Holder Type",
      choices: {
        "01": { label: "Primary", sequence: 1 },
        "03": { label: "Spouse", sequence: 2 },
        "04": { label: "Child 1", sequence: 3 },
        "05": { label: "Child 2", sequence: 4 },
        "07": { label: "Dependent 1", sequence: 5 },
        "08": { label: "Dependent 2", sequence: 6 },
        "09": { label: "Dependent 3", sequence: 7 }
      },
      mandatory: true,
      order: 300
    }),
    holder_name: SingleLineTextVariable({
      question: "Card Holder Name",
      mandatory: true,
      order: 400
    }),
    additional_notes: MultiLineTextVariable({
      question: "Additional Notes",
      order: 500
    })
  }
});
