import "@servicenow/sdk/global";
import { UxListMenuConfig, Applicability } from "@servicenow/sdk/core";
import { adminRole, scisUserRole } from "../../roles/roles.now.ts";

// Applicability for workspace lists
const socialClubApplicability = Applicability({
  $id: Now.ID["social_club_workspace_applicability"],
  name: "Social Club Workspace Users",
  roles: [adminRole, scisUserRole],
});

// Catalog item sys_ids
const MEMBERSHIP_APP = "a7ce9dfda31e444ab404ce57985be280";
const EVENT_REG = "e5f156573184401088e12eabb881c0a5";
const CARD_REQ = "4b57339818bf44ffb4f35f4b04298d9d";
const ALL_ITEMS_FILTER = `cat_itemIN${MEMBERSHIP_APP},${EVENT_REG},${CARD_REQ}`;

export const socialClubListConfig = UxListMenuConfig({
  $id: Now.ID["social_club_list_menu_config"],
  name: "Social Club Workspace List Config",
  description: "Navigation list configuration for the Social Club Workspace",
  categories: [
    // ── Social Requests ──
    {
      $id: Now.ID["cat_social_requests"],
      title: "Social Requests",
      order: 100,
      lists: [
        {
          $id: Now.ID["list_requests_all"],
          title: "All",
          table: "sc_req_item",
          order: 10,
          condition: ALL_ITEMS_FILTER,
          columns: "number,cat_item,request,short_description,opened_by,state,sys_created_on",
          applicabilities: [{ $id: Now.ID["app_requests_all"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_requests_open"],
          title: "Open",
          table: "sc_req_item",
          order: 20,
          condition: `${ALL_ITEMS_FILTER}^active=true`,
          columns: "number,cat_item,request,short_description,opened_by,state,sys_created_on",
          applicabilities: [{ $id: Now.ID["app_requests_open"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_requests_membership"],
          title: "Membership",
          table: "sc_req_item",
          order: 30,
          condition: `cat_item=${MEMBERSHIP_APP}`,
          columns: "number,request,short_description,opened_by,state,sys_created_on",
          applicabilities: [{ $id: Now.ID["app_requests_membership"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_requests_event_reg"],
          title: "Event Registrations",
          table: "sc_req_item",
          order: 40,
          condition: `cat_item=${EVENT_REG}`,
          columns: "number,request,short_description,opened_by,state,sys_created_on",
          applicabilities: [{ $id: Now.ID["app_requests_event_reg"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_requests_card"],
          title: "Card Requests",
          table: "sc_req_item",
          order: 50,
          condition: `cat_item=${CARD_REQ}`,
          columns: "number,request,short_description,opened_by,state,sys_created_on",
          applicabilities: [{ $id: Now.ID["app_requests_card"], applicability: socialClubApplicability }],
        },
      ],
    },
    // ── Members ──
    {
      $id: Now.ID["cat_members"],
      title: "Members",
      order: 200,
      lists: [
        {
          $id: Now.ID["list_members_all"],
          title: "All",
          table: "x_snc_social_club_member",
          order: 10,
          condition: "",
          columns: "name,member_id,current_status,department,working_location,gym_member",
          applicabilities: [{ $id: Now.ID["app_members_all"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_members_active"],
          title: "Active",
          table: "x_snc_social_club_member",
          order: 20,
          condition: "current_status=normal",
          columns: "name,member_id,current_status,department,working_location,gym_member",
          applicabilities: [{ $id: Now.ID["app_members_active"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_members_pending"],
          title: "Pending",
          table: "x_snc_social_club_member",
          order: 30,
          condition: "current_status=pending",
          columns: "name,member_id,current_status,department,working_location,gym_member",
          applicabilities: [{ $id: Now.ID["app_members_pending"], applicability: socialClubApplicability }],
        },
      ],
    },
    // ── Events ──
    {
      $id: Now.ID["cat_events"],
      title: "Events",
      order: 300,
      lists: [
        {
          $id: Now.ID["list_events_all"],
          title: "All",
          table: "x_snc_social_club_event",
          order: 10,
          condition: "",
          columns: "event_name,status,event_date,capacity,enrollment_start,enrollment_end",
          applicabilities: [{ $id: Now.ID["app_events_all"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_events_published"],
          title: "Published",
          table: "x_snc_social_club_event",
          order: 20,
          condition: "status=published",
          columns: "event_name,status,event_date,capacity,enrollment_start,enrollment_end",
          applicabilities: [{ $id: Now.ID["app_events_published"], applicability: socialClubApplicability }],
        },
      ],
    },
    // ── Applications ──
    {
      $id: Now.ID["cat_applications"],
      title: "Applications",
      order: 400,
      lists: [
        {
          $id: Now.ID["list_applications_all"],
          title: "All",
          table: "x_snc_social_club_application",
          order: 10,
          condition: "",
          columns: "number,event,member,status,application_date,total_amount,posted",
          applicabilities: [{ $id: Now.ID["app_applications_all"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_applications_confirmed"],
          title: "Confirmed",
          table: "x_snc_social_club_application",
          order: 20,
          condition: "status=confirm",
          columns: "number,event,member,status,application_date,total_amount,posted",
          applicabilities: [{ $id: Now.ID["app_applications_confirmed"], applicability: socialClubApplicability }],
        },
        {
          $id: Now.ID["list_applications_waiting"],
          title: "Waiting",
          table: "x_snc_social_club_application",
          order: 30,
          condition: "status=waiting",
          columns: "number,event,member,status,application_date,total_amount,posted",
          applicabilities: [{ $id: Now.ID["app_applications_waiting"], applicability: socialClubApplicability }],
        },
      ],
    },
    // ── Financial ──
    {
      $id: Now.ID["cat_financial"],
      title: "Financial",
      order: 500,
      lists: [
        {
          $id: Now.ID["list_posting_history"],
          title: "Posting History",
          table: "x_snc_social_club_posting_log",
          order: 10,
          condition: "",
          columns: "post_date,post_id,total_count,total_amount,status,posted_by",
          applicabilities: [{ $id: Now.ID["app_posting_history"], applicability: socialClubApplicability }],
        },
      ],
    },
  ],
});
