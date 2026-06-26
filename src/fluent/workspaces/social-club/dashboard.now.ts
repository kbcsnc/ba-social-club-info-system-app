import "@servicenow/sdk/global";
import { Dashboard } from "@servicenow/sdk/core";
import { socialClubWorkspace } from "./workspace.now.ts";

// Filter query for all SCIS catalog items
const SCIS_FILTER = "cat_itemINa7ce9dfda31e444ab404ce57985be280,e5f156573184401088e12eabb881c0a5,4b57339818bf44ffb4f35f4b04298d9d";

Dashboard({
  $id: Now.ID["social_club_dashboard"],
  name: "Social Club Dashboard",
  tabs: [
    {
      $id: Now.ID["dashboard_overview_tab"],
      name: "Overview",
      widgets: [
        // Widget 1: Total Requests (single-score)
        {
          $id: Now.ID["widget_total_requests"],
          component: "single-score",
          componentProps: {
            dataSources: [
              {
                label: "Requests",
                sourceType: "table",
                tableOrViewName: "sc_req_item",
                filterQuery: SCIS_FILTER,
                id: "ds_requests",
              },
            ],
            headerTitle: "Total Requests",
            metrics: [
              {
                dataSource: "ds_requests",
                id: "metric_total",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
          },
          height: 14,
          width: 10,
          position: { x: 0, y: 0 },
        },
        // Widget 2: Requests by Service (donut)
        {
          $id: Now.ID["widget_requests_by_service"],
          component: "donut",
          componentProps: {
            dataSources: [
              {
                label: "Requests",
                sourceType: "table",
                tableOrViewName: "sc_req_item",
                filterQuery: SCIS_FILTER,
                id: "ds_requests_service",
              },
            ],
            headerTitle: "Requests by Service",
            metrics: [
              {
                dataSource: "ds_requests_service",
                id: "metric_service",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
            groupBy: [
              {
                groupBy: [{ dataSource: "ds_requests_service", groupByField: "cat_item" }],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
          },
          height: 14,
          width: 14,
          position: { x: 10, y: 0 },
        },
        // Widget 3: Members by Status (horizontal-bar)
        {
          $id: Now.ID["widget_members_by_status"],
          component: "horizontal-bar",
          componentProps: {
            dataSources: [
              {
                label: "Members",
                sourceType: "table",
                tableOrViewName: "x_snc_social_club_member",
                filterQuery: "",
                id: "ds_members",
              },
            ],
            headerTitle: "Members by Status",
            metrics: [
              {
                dataSource: "ds_members",
                id: "metric_members",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
            groupBy: [
              {
                groupBy: [{ dataSource: "ds_members", groupByField: "current_status" }],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
          },
          height: 14,
          width: 12,
          position: { x: 24, y: 0 },
        },
        // Widget 4: Application Trend (line)
        {
          $id: Now.ID["widget_application_trend"],
          component: "line",
          componentProps: {
            dataSources: [
              {
                label: "Applications",
                sourceType: "table",
                tableOrViewName: "x_snc_social_club_application",
                filterQuery: "",
                id: "ds_applications",
              },
            ],
            headerTitle: "Application Trend",
            metrics: [
              {
                dataSource: "ds_applications",
                id: "metric_trend",
                aggregateFunction: "COUNT",
                axisId: "primary",
              },
            ],
            trendBy: {
              trendByFrequency: "month",
              trendByFields: [
                {
                  field: "application_date",
                  metric: "metric_trend",
                },
              ],
            },
          },
          height: 14,
          width: 12,
          position: { x: 36, y: 0 },
        },
        // Widget 5: Recent Requests List (full-width)
        {
          $id: Now.ID["widget_requests_list"],
          component: "list",
          componentProps: {
            dataSources: [
              {
                label: "Requests",
                sourceType: "table",
                tableOrViewName: "sc_req_item",
                filterQuery: SCIS_FILTER,
                id: "ds_requests_list",
              },
            ],
            headerTitle: "Recent Requests",
            columns: "number,cat_item,request,short_description,opened_by,state,sys_created_on",
          },
          height: 24,
          width: 48,
          position: { x: 0, y: 14 },
        },
      ],
    },
  ],
  visibilities: [
    {
      $id: Now.ID["dashboard_visibility"],
      experience: socialClubWorkspace,
    },
  ],
  permissions: [],
});
