import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { adminRole, scisUserRole, posterRole, memberRole } from "../roles/roles.now.ts";

// ============================================================================
// MEMBER CARD TABLE — Table-level ACLs
// ============================================================================

/**
 * Read — scis_user and poster get full read access to all member card records
 */
export const memberCardReadStaff = Acl({
  $id: Now.ID["member_card_read_staff_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  operation: "read",
  roles: [scisUserRole, posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user and poster full read access to member card records",
});

/**
 * Read — member can read only their own card records (ownership via member reference)
 */
export const memberCardReadSelf = Acl({
  $id: Now.ID["member_card_read_self_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  operation: "read",
  roles: [memberRole],
  script: `answer = current.member.sys_user == gs.getUserID();`,
  active: true,
  adminOverrides: true,
  description: "Allow member to read only their own member card records",
});

/**
 * Write — scis_user can update member card records
 */
export const memberCardWrite = Acl({
  $id: Now.ID["member_card_write_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  operation: "write",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to update member card records",
});

/**
 * Create — scis_user can create member card records
 */
export const memberCardCreate = Acl({
  $id: Now.ID["member_card_create_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  operation: "create",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to create member card records",
});

/**
 * Delete — scis_user can delete member card records
 */
export const memberCardDelete = Acl({
  $id: Now.ID["member_card_delete_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  operation: "delete",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to delete member card records",
});

// ============================================================================
// MEMBER CARD TABLE — Field-level ACLs (sensitive data)
// ============================================================================

/**
 * Card last four digits — read restricted to scis_user or admin
 */
export const memberCardLastFourRead = Acl({
  $id: Now.ID["member_card_last_four_read_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  field: "card_last_four",
  operation: "read",
  roles: [scisUserRole, adminRole],
  active: true,
  adminOverrides: true,
  description: "Restrict card_last_four field read to scis_user and admin only",
});

/**
 * Card token — read restricted to admin ONLY
 * This is the most sensitive field — even scis_user cannot read it
 */
export const memberCardTokenRead = Acl({
  $id: Now.ID["member_card_token_read_acl"],
  type: "record",
  table: "x_snc_social_club_member_card",
  field: "card_token",
  operation: "read",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Restrict card_token field read to admin only — highly sensitive",
});
