import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

export const sscCategory = Record({
  $id: Now.ID["x_snc_social_club_ssc_category"],
  table: "sc_category",
  data: {
    title: "Staff Social Club",
    description: "HKJC Staff Social Club services - memberships, events, and member cards",
    sc_catalog: "e0d08b13c3330100c8b837659bba8fb4",
    active: true,
    icon: "user-group-outline"
  }
});
