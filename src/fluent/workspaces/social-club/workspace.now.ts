import "@servicenow/sdk/global";
import { Workspace, Acl } from "@servicenow/sdk/core";
import { socialClubListConfig } from "./list-menu.now.ts";

export const socialClubWorkspace = Workspace({
  $id: Now.ID["social_club_workspace"],
  title: "Social Club Workspace",
  path: "social-club-workspace",
  tables: [
    "sc_req_item",
    "x_snc_social_club_member",
    "x_snc_social_club_event",
    "x_snc_social_club_application",
    "x_snc_social_club_posting_log",
    "x_snc_social_club_member_card",
  ],
  listConfig: socialClubListConfig,
});

// ACL to secure the workspace route
Acl({
  $id: Now.ID["social_club_workspace_acl"],
  type: "ux_route",
  operation: "read",
  roles: ["x_snc_social_club.admin", "x_snc_social_club.scis_user"],
  field: "social-club-workspace.*",
});
