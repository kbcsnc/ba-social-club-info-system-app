import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// === Spring Dinner: 10 applications (6 confirm, 3 waiting, 1 cancel) ===

Record({
  $id: Now.ID["app_001"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001001",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "82f0f2d4a3f14137b3c4fa5b7e01f4cc",
    status: "confirm",
    application_date: "2025-12-10 00:00:00",
    total_amount: 380,
    posted: true,
    post_date: "2026-01-15",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_002"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001002",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "bec8cd914bb848dc9bbf17bb8f6d1dee",
    status: "confirm",
    application_date: "2025-12-15 00:00:00",
    total_amount: 760,
    posted: true,
    post_date: "2026-01-15",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_003"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001003",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "15c231de12d44728af8c38274559584d",
    status: "confirm",
    application_date: "2026-01-02 00:00:00",
    total_amount: 380,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_004"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001004",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "abf45db03a6d4d1c9a8a3804b77f2f26",
    status: "confirm",
    application_date: "2026-01-08 00:00:00",
    total_amount: 860,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_005"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001005",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "4bef0eb8eb604b5ea6870216537e5433",
    status: "confirm",
    application_date: "2026-01-20 00:00:00",
    total_amount: 580,
    posted: true,
    post_date: "2026-02-15",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_006"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001006",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "0d47543667934c079d2d6c2bb331faaf",
    status: "confirm",
    application_date: "2026-02-05 00:00:00",
    total_amount: 380,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_007"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001007",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "40ced24ef4f646efbc815e9b6649c635",
    status: "waiting",
    application_date: "2026-02-18 00:00:00",
    total_amount: 760,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_008"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001008",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "9572a71d355a4e72a9e46a1d48be2b24",
    status: "waiting",
    application_date: "2026-03-01 00:00:00",
    total_amount: 380,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_009"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001009",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "3c14fb98becd4231aafc315d924d02a2",
    status: "waiting",
    application_date: "2026-03-10 00:00:00",
    total_amount: 580,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_010"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001010",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "e1c16509b1d04f99951299cb7429ba18",
    status: "cancel",
    application_date: "2025-12-20 00:00:00",
    total_amount: 380,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

// === Tokyo Tour: 5 applications (3 confirm, 1 waiting, 1 cancel) ===

Record({
  $id: Now.ID["app_011"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001011",
    event: "56cd4c78c6124a1286fc7390c766a683",
    member: "29e7999072cd4ede91f44e738f084196",
    status: "confirm",
    application_date: "2025-11-20 00:00:00",
    total_amount: 12800,
    posted: true,
    post_date: "2026-01-10",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_012"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001012",
    event: "56cd4c78c6124a1286fc7390c766a683",
    member: "dc1601ade9414982aa534217191414d7",
    status: "confirm",
    application_date: "2025-12-01 00:00:00",
    total_amount: 24600,
    posted: true,
    post_date: "2026-01-10",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_013"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001013",
    event: "56cd4c78c6124a1286fc7390c766a683",
    member: "ecb6b4ea543747d195f7d02d8f64df28",
    status: "confirm",
    application_date: "2026-01-05 00:00:00",
    total_amount: 18400,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_014"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001014",
    event: "56cd4c78c6124a1286fc7390c766a683",
    member: "942f22353c3946228c5d3559a6806170",
    status: "waiting",
    application_date: "2026-02-15 00:00:00",
    total_amount: 12800,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_015"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001015",
    event: "56cd4c78c6124a1286fc7390c766a683",
    member: "0abf666be1714a788d6aaf2aeac387ee",
    status: "cancel",
    application_date: "2025-12-10 00:00:00",
    total_amount: 18400,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

// === Yoga Class: 4 applications (3 confirm, 1 waiting) ===

Record({
  $id: Now.ID["app_016"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001016",
    event: "d9f0b68db411443b9a3d8f58f19d52f1",
    member: "a2cd787f1958411baef1b8c056e5d2c9",
    status: "confirm",
    application_date: "2026-01-10 00:00:00",
    total_amount: 1200,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_017"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001017",
    event: "d9f0b68db411443b9a3d8f58f19d52f1",
    member: "b02babb43eb7489683ee84308afd349f",
    status: "confirm",
    application_date: "2026-01-15 00:00:00",
    total_amount: 1200,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_018"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001018",
    event: "d9f0b68db411443b9a3d8f58f19d52f1",
    member: "95bff581f643418bb52777660f9367ad",
    status: "confirm",
    application_date: "2026-02-01 00:00:00",
    total_amount: 1200,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_019"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001019",
    event: "d9f0b68db411443b9a3d8f58f19d52f1",
    member: "aff7ffe887964314b80185881a2b4d37",
    status: "waiting",
    application_date: "2026-02-20 00:00:00",
    total_amount: 1200,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

// === Family Day: 5 applications (3 confirm, 1 waiting, 1 cancel) ===

Record({
  $id: Now.ID["app_020"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001020",
    event: "0fe5d34837694757b9a604c866c6a7dd",
    member: "b21988c42f8344eb85411a665d27917c",
    status: "confirm",
    application_date: "2026-01-12 00:00:00",
    total_amount: 960,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_021"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001021",
    event: "0fe5d34837694757b9a604c866c6a7dd",
    member: "48faf8885e0b4547a55961d30212ab24",
    status: "confirm",
    application_date: "2026-01-25 00:00:00",
    total_amount: 580,
    posted: true,
    post_date: "2026-02-15",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_022"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001022",
    event: "0fe5d34837694757b9a604c866c6a7dd",
    member: "cb3d9acbe01e4492a34eaa16fc6fa220",
    status: "confirm",
    application_date: "2026-02-08 00:00:00",
    total_amount: 380,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_023"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001023",
    event: "0fe5d34837694757b9a604c866c6a7dd",
    member: "131860ac9c9d42519f61a27802cd62e9",
    status: "waiting",
    application_date: "2026-03-05 00:00:00",
    total_amount: 580,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_024"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001024",
    event: "0fe5d34837694757b9a604c866c6a7dd",
    member: "29a344fc586648cf89d1192260c9ed4e",
    status: "cancel",
    application_date: "2026-01-18 00:00:00",
    total_amount: 380,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

// === Wine Tasting: 4 applications (2 confirm, 2 waiting) ===

Record({
  $id: Now.ID["app_025"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001025",
    event: "f6fc4069ad5541a8b5289582da5c10aa",
    member: "29e7999072cd4ede91f44e738f084196",
    status: "confirm",
    application_date: "2026-01-20 00:00:00",
    total_amount: 680,
    posted: true,
    post_date: "2026-02-15",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_026"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001026",
    event: "f6fc4069ad5541a8b5289582da5c10aa",
    member: "ecb6b4ea543747d195f7d02d8f64df28",
    status: "confirm",
    application_date: "2026-02-01 00:00:00",
    total_amount: 680,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_027"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001027",
    event: "f6fc4069ad5541a8b5289582da5c10aa",
    member: "0abf666be1714a788d6aaf2aeac387ee",
    status: "waiting",
    application_date: "2026-02-28 00:00:00",
    total_amount: 680,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_028"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001028",
    event: "f6fc4069ad5541a8b5289582da5c10aa",
    member: "b02babb43eb7489683ee84308afd349f",
    status: "waiting",
    application_date: "2026-03-10 00:00:00",
    total_amount: 680,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

// === Photography Workshop: 2 applications (2 confirm) ===

Record({
  $id: Now.ID["app_029"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001029",
    event: "ce1c0d30a3544445b58d72b229dde63d",
    member: "dc1601ade9414982aa534217191414d7",
    status: "confirm",
    application_date: "2025-09-15 00:00:00",
    total_amount: 380,
    posted: true,
    post_date: "2025-10-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_030"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001030",
    event: "ce1c0d30a3544445b58d72b229dde63d",
    member: "942f22353c3946228c5d3559a6806170",
    status: "confirm",
    application_date: "2025-09-20 00:00:00",
    total_amount: 380,
    posted: true,
    post_date: "2025-10-01",
  },
  $meta: { installMethod: "demo" },
});

// === KB Cheung (member_041) applications - so logged-in user can see their apps ===

Record({
  $id: Now.ID["app_031"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001031",
    event: "0f9b942424e44cfb828ee3dfc7d3deaf",
    member: "70bb508fd8b440d89f9061451eb5a2b1",
    status: "confirm",
    application_date: "2025-12-12 00:00:00",
    total_amount: 860,
    posted: true,
    post_date: "2026-01-15",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_032"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001032",
    event: "56cd4c78c6124a1286fc7390c766a683",
    member: "70bb508fd8b440d89f9061451eb5a2b1",
    status: "confirm",
    application_date: "2026-01-08 00:00:00",
    total_amount: 24600,
    posted: true,
    post_date: "2026-02-01",
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_033"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001033",
    event: "f6fc4069ad5541a8b5289582da5c10aa",
    member: "70bb508fd8b440d89f9061451eb5a2b1",
    status: "waiting",
    application_date: "2026-03-05 00:00:00",
    total_amount: 680,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["app_034"],
  table: "x_snc_social_club_application",
  data: {
    number: "APP0001034",
    event: "d9f0b68db411443b9a3d8f58f19d52f1",
    member: "70bb508fd8b440d89f9061451eb5a2b1",
    status: "confirm",
    application_date: "2026-02-10 00:00:00",
    total_amount: 1200,
    posted: false,
  },
  $meta: { installMethod: "demo" },
});
