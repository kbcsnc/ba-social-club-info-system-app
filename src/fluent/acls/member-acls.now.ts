import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { adminRole, scisUserRole, posterRole, memberRole } from "../roles/roles.now.ts";

// ============================================================================
// MEMBER TABLE — Table-level ACLs
// ============================================================================

/**
 * Read — scis_user and poster get full read access to all member records
 */
export const memberReadStaff = Acl({
  $id: Now.ID["member_read_staff_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  operation: "read",
  roles: [scisUserRole, posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user and poster full read access to member records",
});

/**
 * Read — member can read only their own record (ownership check via script)
 */
export const memberReadSelf = Acl({
  $id: Now.ID["member_read_self_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  operation: "read",
  roles: [memberRole],
  script: `answer = current.sys_user == gs.getUserID();`,
  active: true,
  adminOverrides: true,
  description: "Allow member to read only their own member record",
});

/**
 * Write — scis_user can update member records
 */
export const memberWrite = Acl({
  $id: Now.ID["member_write_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  operation: "write",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to update member records",
});

/**
 * Create — scis_user can create member records
 */
export const memberCreate = Acl({
  $id: Now.ID["member_create_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  operation: "create",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to create member records",
});

/**
 * Delete — scis_user can delete member records
 */
export const memberDelete = Acl({
  $id: Now.ID["member_delete_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  operation: "delete",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to delete member records",
});

// ============================================================================
// MEMBER TABLE — Field-level ACLs (sensitive data)
// ============================================================================

/**
 * Mobile field — read restricted to scis_user or admin
 * Members cannot see their own mobile via the record (even if they have table read)
 */
export const memberMobileRead = Acl({
  $id: Now.ID["member_mobile_read_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  field: "mobile",
  operation: "read",
  roles: [scisUserRole, adminRole],
  active: true,
  adminOverrides: true,
  description: "Restrict mobile field read to scis_user and admin only",
});

/**
 * Private email field — read restricted to scis_user or admin
 */
export const memberPrivateEmailRead = Acl({
  $id: Now.ID["member_private_email_read_acl"],
  type: "record",
  table: "x_snc_social_club_member",
  field: "private_email",
  operation: "read",
  roles: [scisUserRole, adminRole],
  active: true,
  adminOverrides: true,
  description: "Restrict private_email field read to scis_user and admin only",
});
