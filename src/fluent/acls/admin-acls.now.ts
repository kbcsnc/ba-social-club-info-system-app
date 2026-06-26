import "@servicenow/sdk/global";
import { Acl } from "@servicenow/sdk/core";
import { scisUserRole } from "../roles/roles.now.ts";

// ============================================================================
// HCMS STAFF TABLE — x_snc_social_club_hcms_staff
// scis_user: full CRUD | admin: inherits via containsRoles
// ============================================================================

export const hcmsStaffRead = Acl({
  $id: Now.ID["hcms_staff_read_acl"],
  type: "record",
  table: "x_snc_social_club_hcms_staff",
  operation: "read",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to read HCMS staff records",
});

export const hcmsStaffWrite = Acl({
  $id: Now.ID["hcms_staff_write_acl"],
  type: "record",
  table: "x_snc_social_club_hcms_staff",
  operation: "write",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to update HCMS staff records",
});

export const hcmsStaffCreate = Acl({
  $id: Now.ID["hcms_staff_create_acl"],
  type: "record",
  table: "x_snc_social_club_hcms_staff",
  operation: "create",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to create HCMS staff records",
});

export const hcmsStaffDelete = Acl({
  $id: Now.ID["hcms_staff_delete_acl"],
  type: "record",
  table: "x_snc_social_club_hcms_staff",
  operation: "delete",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to delete HCMS staff records",
});

// ============================================================================
// APPLICANT TABLE — x_snc_social_club_applicant
// scis_user: full CRUD | admin: inherits via containsRoles
// ============================================================================

export const applicantRead = Acl({
  $id: Now.ID["applicant_read_acl"],
  type: "record",
  table: "x_snc_social_club_applicant",
  operation: "read",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to read applicant records",
});

export const applicantWrite = Acl({
  $id: Now.ID["applicant_write_acl"],
  type: "record",
  table: "x_snc_social_club_applicant",
  operation: "write",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to update applicant records",
});

export const applicantCreate = Acl({
  $id: Now.ID["applicant_create_acl"],
  type: "record",
  table: "x_snc_social_club_applicant",
  operation: "create",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to create applicant records",
});

export const applicantDelete = Acl({
  $id: Now.ID["applicant_delete_acl"],
  type: "record",
  table: "x_snc_social_club_applicant",
  operation: "delete",
  roles: [scisUserRole],
  active: true,
  adminOverrides: true,
  description: "Allow scis_user to delete applicant records",
});
