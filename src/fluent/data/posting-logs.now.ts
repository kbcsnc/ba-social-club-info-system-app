import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// Posting Log 1: SUBS Nov 2025
Record({
  $id: Now.ID["post_subs_nov_2025"],
  table: "x_snc_social_club_posting_log",
  data: {
    post_date: "2025-11-01",
    version: 1,
    post_id: "subs",
    filename: "SUBS_20251101_V1.txt",
    total_count: 20,
    total_amount: 1200.00,
    status: "posted",
  },
  $meta: { installMethod: "demo" },
});

// Posting Log 2: GYMN HV Nov 2025
Record({
  $id: Now.ID["post_gymn_hv_nov_2025"],
  table: "x_snc_social_club_posting_log",
  data: {
    post_date: "2025-11-01",
    version: 1,
    post_id: "gymn",
    filename: "GYMN_HV_20251101_V1.txt",
    total_count: 8,
    total_amount: 960.00,
    status: "posted",
  },
  $meta: { installMethod: "demo" },
});

// Posting Log 3: GYMN ST Nov 2025
Record({
  $id: Now.ID["post_gymn_st_nov_2025"],
  table: "x_snc_social_club_posting_log",
  data: {
    post_date: "2025-11-01",
    version: 1,
    post_id: "gymn",
    filename: "GYMN_ST_20251101_V1.txt",
    total_count: 6,
    total_amount: 720.00,
    status: "posted",
  },
  $meta: { installMethod: "demo" },
});

// Posting Log 4: EVNT Oct 2025
Record({
  $id: Now.ID["post_evnt_oct_2025"],
  table: "x_snc_social_club_posting_log",
  data: {
    post_date: "2025-10-15",
    version: 1,
    post_id: "evnt",
    filename: "EVNT_20251015_V1.txt",
    total_count: 15,
    total_amount: 8700.00,
    status: "posted",
  },
  $meta: { installMethod: "demo" },
});

// Posting Log 5: CARD Sep 2025
Record({
  $id: Now.ID["post_card_sep_2025"],
  table: "x_snc_social_club_posting_log",
  data: {
    post_date: "2025-09-01",
    version: 1,
    post_id: "card",
    filename: "CARD_20250901_V1.txt",
    total_count: 3,
    total_amount: 150.00,
    status: "posted",
  },
  $meta: { installMethod: "demo" },
});

// Posting Log 6: SUBS Oct 2025
Record({
  $id: Now.ID["post_subs_oct_2025"],
  table: "x_snc_social_club_posting_log",
  data: {
    post_date: "2025-10-01",
    version: 1,
    post_id: "subs",
    filename: "SUBS_20251001_V1.txt",
    total_count: 22,
    total_amount: 1320.00,
    status: "posted",
  },
  $meta: { installMethod: "demo" },
});
