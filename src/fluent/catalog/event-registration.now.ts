import "@servicenow/sdk/global";
import {
  CatalogItem,
  ReferenceVariable,
  SelectBoxVariable,
  MultiLineTextVariable
} from "@servicenow/sdk/core";

export const eventRegistration = CatalogItem({
  $id: Now.ID["x_snc_social_club_event_registration"],
  name: "Staff Social Club - Event Registration",
  shortDescription: "Register for a social club event",
  description: "Register to attend a Staff Social Club event. Select your event and number of tickets.",

  catalogs: ["e0d08b13c3330100c8b837659bba8fb4"],
  categories: [Now.ref("sc_category", "x_snc_social_club_ssc_category")],

  requestMethod: "submit",
  omitPrice: true,
  hideQuantitySelector: true,
  hideAddToCart: true,

  fulfillmentAutomationLevel: "fullyAutomated",
  deliveryTime: { days: 1, hours: 0 },

  variables: {
    member_reference: ReferenceVariable({
      question: "Member",
      referenceTable: "x_snc_social_club_member",
      mandatory: true,
      order: 100
    }),
    event_reference: ReferenceVariable({
      question: "Event",
      referenceTable: "x_snc_social_club_event",
      referenceQualCondition: "status=published",
      mandatory: true,
      order: 200
    }),
    ticket_qty: SelectBoxVariable({
      question: "Number of Tickets",
      choices: {
        "1": { label: "1", sequence: 1 },
        "2": { label: "2", sequence: 2 },
        "3": { label: "3", sequence: 3 },
        "4": { label: "4", sequence: 4 },
        "5": { label: "5", sequence: 5 }
      },
      mandatory: true,
      order: 300
    }),
    dietary_requirements: MultiLineTextVariable({
      question: "Dietary Requirements",
      order: 400
    }),
    special_requests: MultiLineTextVariable({
      question: "Special Requests",
      order: 500
    })
  }
});
