import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { adminRole, scisUserRole, posterRole } from "../roles/roles.now.ts";

// ============================================================================
// FEE SCHEDULE TABLE — x_snc_social_club_fee_schedule
// scis_user/poster: read only | admin: full CRUD
// ============================================================================

export const feeScheduleRead = Acl({
  $id: Now.ID["fee_schedule_read_acl"],
  type: "record",
  table: "x_snc_social_club_fee_schedule",
  operation: "read",
  roles: [scisUserRole, posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user and poster to read fee schedule records",
});

export const feeScheduleWrite = Acl({
  $id: Now.ID["fee_schedule_write_acl"],
  type: "record",
  table: "x_snc_social_club_fee_schedule",
  operation: "write",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to update fee schedule records",
});

export const feeScheduleCreate = Acl({
  $id: Now.ID["fee_schedule_create_acl"],
  type: "record",
  table: "x_snc_social_club_fee_schedule",
  operation: "create",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to create fee schedule records",
});

export const feeScheduleDelete = Acl({
  $id: Now.ID["fee_schedule_delete_acl"],
  type: "record",
  table: "x_snc_social_club_fee_schedule",
  operation: "delete",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to delete fee schedule records",
});

// ============================================================================
// POSTING LOG TABLE — x_snc_social_club_posting_log
// scis_user: read | poster: read + create | admin: full CRUD
// ============================================================================

export const postingLogRead = Acl({
  $id: Now.ID["posting_log_read_acl"],
  type: "record",
  table: "x_snc_social_club_posting_log",
  operation: "read",
  roles: [scisUserRole, posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user and poster to read posting log records",
});

export const postingLogCreate = Acl({
  $id: Now.ID["posting_log_create_acl"],
  type: "record",
  table: "x_snc_social_club_posting_log",
  operation: "create",
  roles: [posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow poster to create posting log records",
});

export const postingLogWrite = Acl({
  $id: Now.ID["posting_log_write_acl"],
  type: "record",
  table: "x_snc_social_club_posting_log",
  operation: "write",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to update posting log records",
});

export const postingLogDelete = Acl({
  $id: Now.ID["posting_log_delete_acl"],
  type: "record",
  table: "x_snc_social_club_posting_log",
  operation: "delete",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to delete posting log records",
});

// ============================================================================
// CHARGE DETAIL TABLE — x_snc_social_club_charge_detail
// scis_user: read | poster: read + create | admin: full CRUD
// ============================================================================

export const chargeDetailRead = Acl({
  $id: Now.ID["charge_detail_read_acl"],
  type: "record",
  table: "x_snc_social_club_charge_detail",
  operation: "read",
  roles: [scisUserRole, posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user and poster to read charge detail records",
});

export const chargeDetailCreate = Acl({
  $id: Now.ID["charge_detail_create_acl"],
  type: "record",
  table: "x_snc_social_club_charge_detail",
  operation: "create",
  roles: [posterRole],
  active: true,
  adminOverrides: true,
  description: "Allow poster to create charge detail records",
});

export const chargeDetailWrite = Acl({
  $id: Now.ID["charge_detail_write_acl"],
  type: "record",
  table: "x_snc_social_club_charge_detail",
  operation: "write",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to update charge detail records",
});

export const chargeDetailDelete = Acl({
  $id: Now.ID["charge_detail_delete_acl"],
  type: "record",
  table: "x_snc_social_club_charge_detail",
  operation: "delete",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to delete charge detail records",
});

// ============================================================================
// MANUAL INPUT TABLE — x_snc_social_club_manual_input
// scis_user: read | admin: full CRUD
// ============================================================================

export const manualInputRead = Acl({
  $id: Now.ID["manual_input_read_acl"],
  type: "record",
  table: "x_snc_social_club_manual_input",
  operation: "read",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to read manual input records",
});

export const manualInputWrite = Acl({
  $id: Now.ID["manual_input_write_acl"],
  type: "record",
  table: "x_snc_social_club_manual_input",
  operation: "write",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to update manual input records",
});

export const manualInputCreate = Acl({
  $id: Now.ID["manual_input_create_acl"],
  type: "record",
  table: "x_snc_social_club_manual_input",
  operation: "create",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to create manual input records",
});

export const manualInputDelete = Acl({
  $id: Now.ID["manual_input_delete_acl"],
  type: "record",
  table: "x_snc_social_club_manual_input",
  operation: "delete",
  roles: [adminRole],
  active: true,
  adminOverrides: true,
  description: "Allow admin to delete manual input records",
});
