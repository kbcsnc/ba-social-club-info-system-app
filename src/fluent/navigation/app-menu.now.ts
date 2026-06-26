import "@servicenow/sdk/global";
import { ApplicationMenu, Record } from "@servicenow/sdk/core";

// Application Menu
const applicationMenu = ApplicationMenu({
  $id: Now.ID["scis_app_menu"],
  title: "Social Club (SCIS)",
  hint: "Staff Social Club Information System",
  roles: ["x_snc_social_club.scis_user"],
  active: true
});

// SSC Operations — main workspace
Record({
  $id: Now.ID["scis_module_workspace"],
  table: "sys_app_module",
  data: {
    title: "SSC Operations",
    application: applicationMenu,
    link_type: "DIRECT",
    query: "x_snc_social_club_ssc_operations.do",
    roles: ["x_snc_social_club.scis_user"],
    active: true,
    order: 100
  }
});

// Members list
Record({
  $id: Now.ID["scis_module_members"],
  table: "sys_app_module",
  data: {
    title: "Members",
    application: applicationMenu,
    link_type: "LIST",
    name: "x_snc_social_club_member",
    roles: ["x_snc_social_club.scis_user"],
    active: true,
    order: 200
  }
});

// Member Cards list
Record({
  $id: Now.ID["scis_module_member_cards"],
  table: "sys_app_module",
  data: {
    title: "Member Cards",
    application: applicationMenu,
    link_type: "LIST",
    name: "x_snc_social_club_member_card",
    roles: ["x_snc_social_club.scis_user"],
    active: true,
    order: 300
  }
});

// Events list
Record({
  $id: Now.ID["scis_module_events"],
  table: "sys_app_module",
  data: {
    title: "Events",
    application: applicationMenu,
    link_type: "LIST",
    name: "x_snc_social_club_event",
    roles: ["x_snc_social_club.scis_user"],
    active: true,
    order: 400
  }
});

// Applications list
Record({
  $id: Now.ID["scis_module_applications"],
  table: "sys_app_module",
  data: {
    title: "Applications",
    application: applicationMenu,
    link_type: "LIST",
    name: "x_snc_social_club_application",
    roles: ["x_snc_social_club.scis_user"],
    active: true,
    order: 500
  }
});

// Fee Schedules list
Record({
  $id: Now.ID["scis_module_fee_schedules"],
  table: "sys_app_module",
  data: {
    title: "Fee Schedules",
    application: applicationMenu,
    link_type: "LIST",
    name: "x_snc_social_club_fee_schedule",
    roles: ["x_snc_social_club.admin"],
    active: true,
    order: 600
  }
});

// Posting History list
Record({
  $id: Now.ID["scis_module_posting_history"],
  table: "sys_app_module",
  data: {
    title: "Posting History",
    application: applicationMenu,
    link_type: "LIST",
    name: "x_snc_social_club_posting_log",
    roles: ["x_snc_social_club.poster"],
    active: true,
    order: 700
  }
});
