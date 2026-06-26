import "@servicenow/sdk/global";
import { UiPage } from "@servicenow/sdk/core";
import page from "../../client/index.html";

export const x_snc_social_club_ssc_operations = UiPage({
  $id: Now.ID["ssc-operations-page"],
  endpoint: "x_snc_social_club_ssc_operations.do",
  html: page,
  direct: true
});
