import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { scisUserRole, memberRole } from "../roles/roles.now.ts";

// ============================================================================
// EVENT TABLE — Table-level ACLs
// ============================================================================

/**
 * Read — scis_user gets full read access to all event records (all statuses)
 */
export const eventReadStaff = Acl({
  $id: Now.ID["event_read_staff_acl"],
  type: "record",
  table: "x_snc_social_club_event",
  operation: "read",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user full read access to all event records",
});

/**
 * Read — member can only read published events (condition-based filtering)
 */
export const eventReadMember = Acl({
  $id: Now.ID["event_read_member_acl"],
  type: "record",
  table: "x_snc_social_club_event",
  operation: "read",
  roles: [memberRole],
  condition: "status=published",
  active: true,
  adminOverrides: true,
  description: "Allow member to read only published events",
});

/**
 * Write — scis_user can update event records
 */
export const eventWrite = Acl({
  $id: Now.ID["event_write_acl"],
  type: "record",
  table: "x_snc_social_club_event",
  operation: "write",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to update event records",
});

/**
 * Create — scis_user can create event records
 */
export const eventCreate = Acl({
  $id: Now.ID["event_create_acl"],
  type: "record",
  table: "x_snc_social_club_event",
  operation: "create",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to create event records",
});

/**
 * Delete — scis_user can delete event records
 */
export const eventDelete = Acl({
  $id: Now.ID["event_delete_acl"],
  type: "record",
  table: "x_snc_social_club_event",
  operation: "delete",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to delete event records",
});
