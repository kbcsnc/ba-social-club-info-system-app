import "@servicenow/sdk/global";
import { UiPage } from "@servicenow/sdk/core";
import page from "../../client/index.html";

export const x_snc_social_club_ssc_portal = UiPage({
  $id: Now.ID["ssc-portal-page"],
  endpoint: "x_snc_social_club_ssc_portal.do",
  html: page,
  direct: true,
});
