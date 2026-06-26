import "@servicenow/sdk/global";
import { Property } from "@servicenow/sdk/core";
import { adminRole } from "../roles/roles.now.ts";

/**
 * SCIS Control Settings (System Properties)
 * These replace the legacy "Control Setting" table (UC 1.4)
 */

// Posting file output path (attachment-based for demo)
Property({
  $id: Now.ID["prop_posting_output"],
  name: "x_snc_social_club.posting.output_path",
  type: "string",
  value: "/attachment",
  description:
    "Posting file output destination. Use '/attachment' for sys_attachment download or an SFTP path when the outbound spoke is enabled.",
  roles: {
    read: ["x_snc_social_club.admin"],
    write: [adminRole]
  }
});

// Special service account for automated operations
Property({
  $id: Now.ID["prop_service_account"],
  name: "x_snc_social_club.service_account",
  type: "string",
  value: "svc_scis_automation",
  description:
    "Service account username used for automated posting and HCMS sync operations.",
  roles: {
    read: ["x_snc_social_club.admin"],
    write: [adminRole]
  }
});

// Report queue size
Property({
  $id: Now.ID["prop_report_queue_size"],
  name: "x_snc_social_club.report.queue_size",
  type: "integer",
  value: "50",
  description:
    "Maximum number of concurrent report generation jobs allowed in the queue.",
  roles: {
    read: ["x_snc_social_club.admin"],
    write: [adminRole]
  }
});

// Housekeeping retention days
Property({
  $id: Now.ID["prop_housekeeping_days"],
  name: "x_snc_social_club.housekeeping.retention_days",
  type: "integer",
  value: "365",
  description:
    "Number of days to retain audit log and posting history records before archival.",
  roles: {
    read: ["x_snc_social_club.admin"],
    write: [adminRole]
  }
});

// Bank merchant code - Monthly Subscription
Property({
  $id: Now.ID["prop_merchant_subs"],
  name: "x_snc_social_club.bank.merchant_code_subs",
  type: "string",
  value: "0003",
  description:
    "CMB Wing Lung Bank merchant code for Monthly Subscription posting (SUBS).",
  roles: {
    read: ["x_snc_social_club.admin", "x_snc_social_club.poster"],
    write: [adminRole]
  }
});

// Bank merchant code - Gymnasium
Property({
  $id: Now.ID["prop_merchant_gymn"],
  name: "x_snc_social_club.bank.merchant_code_gymn",
  type: "string",
  value: "0047",
  description:
    "CMB Wing Lung Bank merchant code for Gymnasium fee posting (GYMN).",
  roles: {
    read: ["x_snc_social_club.admin", "x_snc_social_club.poster"],
    write: [adminRole]
  }
});

// Bank merchant code - Event
Property({
  $id: Now.ID["prop_merchant_evnt"],
  name: "x_snc_social_club.bank.merchant_code_evnt",
  type: "string",
  value: "0005",
  description:
    "CMB Wing Lung Bank merchant code for Event Application posting (EVNT).",
  roles: {
    read: ["x_snc_social_club.admin", "x_snc_social_club.poster"],
    write: [adminRole]
  }
});

// Bank merchant code - Fitness
Property({
  $id: Now.ID["prop_merchant_fitness"],
  name: "x_snc_social_club.bank.merchant_code_fitness",
  type: "string",
  value: "0095",
  description:
    "CMB Wing Lung Bank merchant code for Fitness class posting.",
  roles: {
    read: ["x_snc_social_club.admin", "x_snc_social_club.poster"],
    write: [adminRole]
  }
});

// Bank merchant code - Dependent Card
Property({
  $id: Now.ID["prop_merchant_depcard"],
  name: "x_snc_social_club.bank.merchant_code_depcard",
  type: "string",
  value: "0096",
  description:
    "CMB Wing Lung Bank merchant code for Dependent Card issue posting.",
  roles: {
    read: ["x_snc_social_club.admin", "x_snc_social_club.poster"],
    write: [adminRole]
  }
});

// HCMS sync enabled flag
Property({
  $id: Now.ID["prop_hcms_sync_enabled"],
  name: "x_snc_social_club.hcms.sync_enabled",
  type: "boolean",
  value: "true",
  description:
    "Enable or disable the daily HCMS staff data synchronization. Set to false in non-production environments.",
  roles: {
    read: ["x_snc_social_club.admin"],
    write: [adminRole]
  }
});
