import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// === Monthly Subscription ===
Record({
  $id: Now.ID["fee_monthly_sub_2023"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "monthly_subscription",
    amount: 50.00,
    effective_start: "2023-01-01",
    effective_end: "2023-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_monthly_sub_2024"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "monthly_subscription",
    amount: 55.00,
    effective_start: "2024-01-01",
    effective_end: "2024-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_monthly_sub_2025"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "monthly_subscription",
    amount: 60.00,
    effective_start: "2025-01-01",
  },
  $meta: { installMethod: "demo" },
});

// === Gym Member ===
Record({
  $id: Now.ID["fee_gym_member_2023"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_member",
    amount: 100.00,
    effective_start: "2023-01-01",
    effective_end: "2023-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_gym_member_2024"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_member",
    amount: 110.00,
    effective_start: "2024-01-01",
    effective_end: "2024-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_gym_member_2025"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_member",
    amount: 120.00,
    effective_start: "2025-01-01",
  },
  $meta: { installMethod: "demo" },
});

// === Gym Dependent ===
Record({
  $id: Now.ID["fee_gym_dep_2023"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_dependent",
    amount: 80.00,
    effective_start: "2023-01-01",
    effective_end: "2023-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_gym_dep_2024"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_dependent",
    amount: 85.00,
    effective_start: "2024-01-01",
    effective_end: "2024-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_gym_dep_2025"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_dependent",
    amount: 90.00,
    effective_start: "2025-01-01",
  },
  $meta: { installMethod: "demo" },
});

// === Gym Non-Member Dependent ===
Record({
  $id: Now.ID["fee_gym_nmd_2023"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_non_member_dependent",
    amount: 150.00,
    effective_start: "2023-01-01",
    effective_end: "2023-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_gym_nmd_2024"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_non_member_dependent",
    amount: 160.00,
    effective_start: "2024-01-01",
    effective_end: "2024-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_gym_nmd_2025"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "gym_non_member_dependent",
    amount: 170.00,
    effective_start: "2025-01-01",
  },
  $meta: { installMethod: "demo" },
});

// === Card Issue ===
Record({
  $id: Now.ID["fee_card_issue_2023"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "card_issue",
    amount: 50.00,
    effective_start: "2023-01-01",
    effective_end: "2023-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_card_issue_2024"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "card_issue",
    amount: 50.00,
    effective_start: "2024-01-01",
    effective_end: "2024-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_card_issue_2025"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "card_issue",
    amount: 50.00,
    effective_start: "2025-01-01",
  },
  $meta: { installMethod: "demo" },
});

// === Dependent Card Issue ===
Record({
  $id: Now.ID["fee_dep_card_2023"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "dependent_card_issue",
    amount: 30.00,
    effective_start: "2023-01-01",
    effective_end: "2023-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_dep_card_2024"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "dependent_card_issue",
    amount: 30.00,
    effective_start: "2024-01-01",
    effective_end: "2024-12-31",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["fee_dep_card_2025"],
  table: "x_snc_social_club_fee_schedule",
  data: {
    fee_type: "dependent_card_issue",
    amount: 30.00,
    effective_start: "2025-01-01",
  },
  $meta: { installMethod: "demo" },
});
