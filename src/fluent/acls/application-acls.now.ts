import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { scisUserRole, memberRole } from "../roles/roles.now.ts";

// ============================================================================
// APPLICATION TABLE — Table-level ACLs
// ============================================================================

/**
 * Read — scis_user gets full read access to all application records
 */
export const applicationReadStaff = Acl({
  $id: Now.ID["application_read_staff_acl"],
  type: "record",
  table: "x_snc_social_club_application",
  operation: "read",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user full read access to all application records",
});

/**
 * Read — member can only read their own applications (ownership via member reference)
 */
export const applicationReadSelf = Acl({
  $id: Now.ID["application_read_self_acl"],
  type: "record",
  table: "x_snc_social_club_application",
  operation: "read",
  roles: [memberRole],
  script: `answer = current.member.sys_user == gs.getUserID();`,
  active: true,
  adminOverrides: true,
  description: "Allow member to read only their own application records",
});

/**
 * Write — scis_user can update application records
 */
export const applicationWrite = Acl({
  $id: Now.ID["application_write_acl"],
  type: "record",
  table: "x_snc_social_club_application",
  operation: "write",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to update application records",
});

/**
 * Create — scis_user and member can create application records
 * Member create does not require a script — role alone is sufficient
 */
export const applicationCreate = Acl({
  $id: Now.ID["application_create_acl"],
  type: "record",
  table: "x_snc_social_club_application",
  operation: "create",
  roles: [scisUserRole, memberRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user and member to create application records",
});

/**
 * Delete — scis_user can delete application records
 */
export const applicationDelete = Acl({
  $id: Now.ID["application_delete_acl"],
  type: "record",
  table: "x_snc_social_club_application",
  operation: "delete",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to delete application records",
});
