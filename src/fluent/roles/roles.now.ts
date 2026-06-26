import "@servicenow/sdk/global";
import { Role } from "@servicenow/sdk/core";

/**
 * SCIS Roles
 * - member: End-user (SSC member) — self-service access only
 * - scis_user: Back-office SSC staff — member/event/application maintenance
 * - poster: Segregated posting confirmation role
 * - admin: System Administrator — full access, contains all other roles
 */

export const memberRole = Role({
  name: "x_snc_social_club.member",
  description:
    "SSC Member: read own profile, apply for events, view own applications"
});

export const scisUserRole = Role({
  name: "x_snc_social_club.scis_user",
  description:
    "SCIS User: member/event/application/penalty maintenance, posting preview",
  containsRoles: ["canvas_user"],
});

export const posterRole = Role({
  name: "x_snc_social_club.poster",
  description:
    "SCIS Poster: confirm and generate bank posting files (segregation of duties)"
});

export const adminRole = Role({
  name: "x_snc_social_club.admin",
  description:
    "SCIS Administrator: full system access including fee schedule maintenance and control settings",
  containsRoles: [scisUserRole, posterRole, "canvas_user"],
  scopedAdmin: true
});
