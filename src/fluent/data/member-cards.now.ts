import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// ============================================================
// PRIMARY CARDS (one per member)
// member field references the Record $id from members.now.ts
// ============================================================

// Card for C00001 - CHAN Wai Lun (gym HV)
Record({
  $id: Now.ID["card_001_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_001"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "CHAN Wai Lun",
    card_last_four: "4821",
    card_token: "tok_a1b2c3d4e5f60001",
    card_status: "active",
    issue_date: "2019-03-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2019-03-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for L00002 - LEUNG Ka Yee (gym ST)
Record({
  $id: Now.ID["card_002_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_002"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LEUNG Ka Yee",
    card_last_four: "7392",
    card_token: "tok_b2c3d4e5f6a10002",
    card_status: "active",
    issue_date: "2020-06-15",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2020-06-15",
  },
  $meta: { installMethod: "demo" },
});

// Card for T00003 - TSANG David (no gym)
Record({
  $id: Now.ID["card_003_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_003"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "TSANG David",
    card_last_four: "5614",
    card_token: "tok_c3d4e5f6a1b20003",
    card_status: "active",
    issue_date: "2018-01-10",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for H00004 - HO Priscilla (gym HV, family)
Record({
  $id: Now.ID["card_004_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_004"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "HO Priscilla",
    card_last_four: "2087",
    card_token: "tok_d4e5f6a1b2c30004",
    card_status: "active",
    issue_date: "2019-09-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2019-09-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for N00005 - NG Tin Chun (gym ST)
Record({
  $id: Now.ID["card_005_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_005"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "NG Tin Chun",
    card_last_four: "9453",
    card_token: "tok_e5f6a1b2c3d40005",
    card_status: "active",
    issue_date: "2021-02-01",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2021-02-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for W00006 - WONG Cheryl (no gym)
Record({
  $id: Now.ID["card_006_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_006"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "WONG Cheryl",
    card_last_four: "3716",
    card_token: "tok_f6a1b2c3d4e50006",
    card_status: "active",
    issue_date: "2020-04-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for L00007 - LI Marcus (gym HV, family)
Record({
  $id: Now.ID["card_007_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_007"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LI Marcus",
    card_last_four: "6248",
    card_token: "tok_a1b2c3d4e5f60007",
    card_status: "active",
    issue_date: "2018-07-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2018-07-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for F00008 - FUNG Amy (no gym)
Record({
  $id: Now.ID["card_008_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_008"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "FUNG Amy",
    card_last_four: "1579",
    card_token: "tok_b2c3d4e5f6a10008",
    card_status: "active",
    issue_date: "2022-01-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for S00009 - SIN Ka Ming (gym ST)
Record({
  $id: Now.ID["card_009_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_009"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "SIN Ka Ming",
    card_last_four: "8034",
    card_token: "tok_c3d4e5f6a1b20009",
    card_status: "active",
    issue_date: "2019-11-01",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2019-11-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for K00010 - KWOK Raymond (gym HV, family)
Record({
  $id: Now.ID["card_010_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_010"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "KWOK Raymond",
    card_last_four: "4961",
    card_token: "tok_d4e5f6a1b2c30010",
    card_status: "active",
    issue_date: "2018-05-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2018-05-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for C00011 - CHENG Siu Wai (manual_card - no token/last_four)
Record({
  $id: Now.ID["card_011_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_011"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "CHENG Siu Wai",
    card_status: "active",
    issue_date: "2020-08-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for L00012 - LAM Jennifer (gym HV, family)
Record({
  $id: Now.ID["card_012_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_012"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LAM Jennifer",
    card_last_four: "2847",
    card_token: "tok_f6a1b2c3d4e50012",
    card_status: "active",
    issue_date: "2019-04-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2019-04-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for M00013 - MAK Chi Hung (no gym)
Record({
  $id: Now.ID["card_013_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_013"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "MAK Chi Hung",
    card_last_four: "6193",
    card_token: "tok_a1b2c3d4e5f60013",
    card_status: "active",
    issue_date: "2021-06-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for T00014 - TAM Wing Sum (gym ST, family)
Record({
  $id: Now.ID["card_014_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_014"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "TAM Wing Sum",
    card_last_four: "7526",
    card_token: "tok_b2c3d4e5f6a10014",
    card_status: "active",
    issue_date: "2020-01-15",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2020-01-15",
  },
  $meta: { installMethod: "demo" },
});

// Card for L00015 - LO Hoi Yan (no gym)
Record({
  $id: Now.ID["card_015_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_015"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LO Hoi Yan",
    card_last_four: "3408",
    card_token: "tok_c3d4e5f6a1b20015",
    card_status: "active",
    issue_date: "2022-03-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for Y00016 - YIP Patrick (gym HV)
Record({
  $id: Now.ID["card_016_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_016"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "YIP Patrick",
    card_last_four: "9872",
    card_token: "tok_d4e5f6a1b2c30016",
    card_status: "active",
    issue_date: "2019-01-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2019-01-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for C00017 - CHEUNG Kit Man (no gym)
Record({
  $id: Now.ID["card_017_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_017"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "CHEUNG Kit Man",
    card_last_four: "5139",
    card_token: "tok_e5f6a1b2c3d40017",
    card_status: "active",
    issue_date: "2021-09-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for T00018 - TSE Betty (gym ST, family)
Record({
  $id: Now.ID["card_018_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_018"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "TSE Betty",
    card_last_four: "6784",
    card_token: "tok_f6a1b2c3d4e50018",
    card_status: "active",
    issue_date: "2018-09-01",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2018-09-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for A00019 - AU Mei Ling (gym HV)
Record({
  $id: Now.ID["card_019_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_019"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "AU Mei Ling",
    card_last_four: "2356",
    card_token: "tok_a1b2c3d4e5f60019",
    card_status: "active",
    issue_date: "2020-11-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2020-11-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for P00020 - PANG Derek (no gym)
Record({
  $id: Now.ID["card_020_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_020"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "PANG Derek",
    card_last_four: "8491",
    card_token: "tok_b2c3d4e5f6a10020",
    card_status: "active",
    issue_date: "2022-05-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for L00021 - LEE Wing Kwan (gym ST, family)
Record({
  $id: Now.ID["card_021_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_021"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LEE Wing Kwan",
    card_last_four: "1627",
    card_token: "tok_c3d4e5f6a1b20021",
    card_status: "active",
    issue_date: "2019-06-01",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2019-06-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for T00022 - TANG Jessica (gym HV, family)
Record({
  $id: Now.ID["card_022_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_022"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "TANG Jessica",
    card_last_four: "5763",
    card_token: "tok_d4e5f6a1b2c30022",
    card_status: "active",
    issue_date: "2020-02-01",
    gym_enabled: true,
    gym_location: "hv",
    gym_start_date: "2020-02-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for H00023 - HUNG Chi Wai (manual_card - no token/last_four)
Record({
  $id: Now.ID["card_023_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_023"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "HUNG Chi Wai",
    card_status: "active",
    issue_date: "2023-01-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for W00024 - WONG Ming Yin (gym ST, family)
Record({
  $id: Now.ID["card_024_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_024"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "WONG Ming Yin",
    card_last_four: "4098",
    card_token: "tok_f6a1b2c3d4e50024",
    card_status: "active",
    issue_date: "2021-03-01",
    gym_enabled: true,
    gym_location: "st",
    gym_start_date: "2021-03-01",
  },
  $meta: { installMethod: "demo" },
});

// Card for C00025 - CHOW Kin Wah (pending, no gym)
Record({
  $id: Now.ID["card_025_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_025"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "CHOW Kin Wah",
    card_last_four: "7215",
    card_token: "tok_a1b2c3d4e5f60025",
    card_status: "active",
    issue_date: "2024-11-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for Y00026 - YEUNG Fiona (pending, no gym)
Record({
  $id: Now.ID["card_026_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_026"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "YEUNG Fiona",
    card_last_four: "3846",
    card_token: "tok_b2c3d4e5f6a10026",
    card_status: "active",
    issue_date: "2024-10-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for L00027 - LAI Chi Ho (pending, no gym)
Record({
  $id: Now.ID["card_027_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_027"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LAI Chi Ho",
    card_last_four: "9502",
    card_token: "tok_c3d4e5f6a1b20027",
    card_status: "active",
    issue_date: "2024-12-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for S00028 - SO Wing Han (pending, no gym)
Record({
  $id: Now.ID["card_028_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_028"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "SO Wing Han",
    card_last_four: "6173",
    card_token: "tok_d4e5f6a1b2c30028",
    card_status: "active",
    issue_date: "2024-09-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for T00029 - TONG Alan (pending, no gym)
Record({
  $id: Now.ID["card_029_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_029"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "TONG Alan",
    card_last_four: "2894",
    card_token: "tok_e5f6a1b2c3d40029",
    card_status: "active",
    issue_date: "2024-11-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for I00030 - IP Siu Ming (cancelled)
Record({
  $id: Now.ID["card_030_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_030"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "IP Siu Ming",
    card_last_four: "4537",
    card_token: "tok_f6a1b2c3d4e50030",
    card_status: "returned",
    issue_date: "2019-05-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for M00031 - MOK Lai Shan (cancelled)
Record({
  $id: Now.ID["card_031_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_031"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "MOK Lai Shan",
    card_last_four: "8261",
    card_token: "tok_a1b2c3d4e5f60031",
    card_status: "returned",
    issue_date: "2020-03-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for F00032 - FAN Ho Yin (cancelled)
Record({
  $id: Now.ID["card_032_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_032"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "FAN Ho Yin",
    card_last_four: "1948",
    card_token: "tok_b2c3d4e5f6a10032",
    card_status: "returned",
    issue_date: "2018-11-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for S00033 - SHUM Kai Chung (cancelled)
Record({
  $id: Now.ID["card_033_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_033"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "SHUM Kai Chung",
    card_last_four: "5672",
    card_token: "tok_c3d4e5f6a1b20033",
    card_status: "returned",
    issue_date: "2019-08-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for C00034 - CHAN Mei Fong (resigned)
Record({
  $id: Now.ID["card_034_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_034"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "CHAN Mei Fong",
    card_last_four: "3195",
    card_token: "tok_d4e5f6a1b2c30034",
    card_status: "returned",
    issue_date: "2018-04-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for W00035 - WONG Kam Shing (resigned)
Record({
  $id: Now.ID["card_035_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_035"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "WONG Kam Shing",
    card_last_four: "7843",
    card_token: "tok_e5f6a1b2c3d40035",
    card_status: "returned",
    issue_date: "2019-02-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for L00036 - LAU Chi Keung (resigned)
Record({
  $id: Now.ID["card_036_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_036"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LAU Chi Keung",
    card_last_four: "2416",
    card_token: "tok_f6a1b2c3d4e50036",
    card_status: "returned",
    issue_date: "2020-07-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for Y00037 - YAU Wing Cheung (terminated)
Record({
  $id: Now.ID["card_037_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_037"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "YAU Wing Cheung",
    card_last_four: "6089",
    card_token: "tok_a1b2c3d4e5f60037",
    card_status: "inactive",
    issue_date: "2019-10-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for N00038 - NG Siu Ping (terminated)
Record({
  $id: Now.ID["card_038_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_038"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "NG Siu Ping",
    card_last_four: "4752",
    card_token: "tok_b2c3d4e5f6a10038",
    card_status: "inactive",
    issue_date: "2020-05-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for L00039 - LEE Wai Man (retired)
Record({
  $id: Now.ID["card_039_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_039"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "LEE Wai Man",
    card_last_four: "8314",
    card_token: "tok_c3d4e5f6a1b20039",
    card_status: "returned",
    issue_date: "2018-02-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// Card for C00040 - CHAN Kwok Wah (retired)
Record({
  $id: Now.ID["card_040_primary"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_040"],
    holder_no: "01",
    issue_no: "01",
    holder_name: "CHAN Kwok Wah",
    card_last_four: "5928",
    card_token: "tok_d4e5f6a1b2c30040",
    card_status: "returned",
    issue_date: "2018-06-01",
    returned_indicator: true,
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// ============================================================
// DEPENDENT CARDS (spouse and children for family members)
// Family members: 1, 4, 7, 10, 12, 14, 18, 21, 22, 24
// ============================================================

// --- C00001 CHAN Wai Lun: Spouse ---
Record({
  $id: Now.ID["card_001_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_001"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "CHAN Mei Yee",
    card_last_four: "1234",
    card_token: "tok_sp01a1b2c3d4e5f6",
    card_status: "active",
    issue_date: "2019-03-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- H00004 HO Priscilla: Spouse + Child ---
Record({
  $id: Now.ID["card_004_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_004"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "HO Wing Tat",
    card_last_four: "5678",
    card_token: "tok_sp04d4e5f6a1b2c3",
    card_status: "active",
    issue_date: "2019-09-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["card_004_child1"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_004"],
    holder_no: "04",
    issue_no: "01",
    holder_name: "HO Ka Hei",
    card_last_four: "9012",
    card_token: "tok_ch04d4e5f6a1b2c3",
    card_status: "active",
    issue_date: "2020-01-10",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- L00007 LI Marcus: Spouse + 2 Children ---
Record({
  $id: Now.ID["card_007_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_007"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "LI Fung Mei",
    card_last_four: "3456",
    card_token: "tok_sp07a1b2c3d4e5f6",
    card_status: "active",
    issue_date: "2018-07-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["card_007_child1"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_007"],
    holder_no: "04",
    issue_no: "01",
    holder_name: "LI Tsz Yin",
    card_last_four: "7890",
    card_token: "tok_c107a1b2c3d4e5f6",
    card_status: "active",
    issue_date: "2019-02-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["card_007_child2"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_007"],
    holder_no: "05",
    issue_no: "01",
    holder_name: "LI Tsz Lok",
    card_last_four: "2345",
    card_token: "tok_c207a1b2c3d4e5f6",
    card_status: "active",
    issue_date: "2019-02-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- K00010 KWOK Raymond: Spouse ---
Record({
  $id: Now.ID["card_010_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_010"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "KWOK Lai Kwan",
    card_last_four: "6789",
    card_token: "tok_sp10d4e5f6a1b2c3",
    card_status: "active",
    issue_date: "2018-05-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- L00012 LAM Jennifer: Spouse + Child ---
Record({
  $id: Now.ID["card_012_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_012"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "LAM Wai Kit",
    card_last_four: "0123",
    card_token: "tok_sp12f6a1b2c3d4e5",
    card_status: "active",
    issue_date: "2019-04-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["card_012_child1"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_012"],
    holder_no: "04",
    issue_no: "01",
    holder_name: "LAM Hoi Ching",
    card_last_four: "4567",
    card_token: "tok_c112f6a1b2c3d4e5",
    card_status: "active",
    issue_date: "2019-09-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- T00014 TAM Wing Sum: Spouse ---
Record({
  $id: Now.ID["card_014_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_014"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "TAM Sau Ling",
    card_last_four: "8901",
    card_token: "tok_sp14b2c3d4e5f6a1",
    card_status: "active",
    issue_date: "2020-02-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- T00018 TSE Betty: Spouse + Child ---
Record({
  $id: Now.ID["card_018_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_018"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "TSE Kwok Fai",
    card_last_four: "2345",
    card_token: "tok_sp18f6a1b2c3d4e5",
    card_status: "active",
    issue_date: "2018-09-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["card_018_child1"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_018"],
    holder_no: "04",
    issue_no: "01",
    holder_name: "TSE Hiu Tung",
    card_last_four: "6789",
    card_token: "tok_c118f6a1b2c3d4e5",
    card_status: "active",
    issue_date: "2019-03-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- L00021 LEE Wing Kwan: Spouse ---
Record({
  $id: Now.ID["card_021_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_021"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "LEE Yuk Lan",
    card_last_four: "0123",
    card_token: "tok_sp21c3d4e5f6a1b2",
    card_status: "active",
    issue_date: "2019-06-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- T00022 TANG Jessica: Spouse + Child ---
Record({
  $id: Now.ID["card_022_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_022"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "TANG Chi Ming",
    card_last_four: "4567",
    card_token: "tok_sp22d4e5f6a1b2c3",
    card_status: "active",
    issue_date: "2020-02-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

Record({
  $id: Now.ID["card_022_child1"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_022"],
    holder_no: "04",
    issue_no: "01",
    holder_name: "TANG Lok Yi",
    card_last_four: "8901",
    card_token: "tok_c122d4e5f6a1b2c3",
    card_status: "active",
    issue_date: "2020-06-01",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});

// --- W00024 WONG Ming Yin: Spouse ---
Record({
  $id: Now.ID["card_024_spouse"],
  table: "x_snc_social_club_member_card",
  data: {
    member: Now.ID["member_024"],
    holder_no: "03",
    issue_no: "01",
    holder_name: "WONG Yee Man",
    card_last_four: "2345",
    card_token: "tok_sp24f6a1b2c3d4e5",
    card_status: "active",
    issue_date: "2021-03-15",
    gym_enabled: false,
  },
  $meta: { installMethod: "demo" },
});
