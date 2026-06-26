import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// ============================================================
// HCMS Staff Records — 15 matching members + 5 non-members
// ============================================================

// 1. CHAN Wai Lun (matches member C00001)
Record({
  $id: Now.ID["hcms_staff_001"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10001",
    name_en: "CHAN Wai Lun",
    department: "Information Technology",
    section: "Application Development",
    position: "Senior Analyst Programmer",
    sex: "m",
    date_of_join: "2016-08-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 2. LEUNG Ka Yee (matches member L00002)
Record({
  $id: Now.ID["hcms_staff_002"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10002",
    name_en: "LEUNG Ka Yee",
    department: "HR",
    section: "Talent Acquisition",
    position: "HR Officer",
    sex: "f",
    date_of_join: "2018-03-15",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 3. TSANG David (matches member T00003)
Record({
  $id: Now.ID["hcms_staff_003"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10003",
    name_en: "TSANG David",
    department: "Racing",
    section: "Racing Operations",
    position: "Racing Executive",
    sex: "m",
    date_of_join: "2015-06-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 4. HO Priscilla (matches member H00004)
Record({
  $id: Now.ID["hcms_staff_004"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10004",
    name_en: "HO Priscilla",
    department: "Wagering",
    section: "Digital Wagering",
    position: "Assistant Manager",
    sex: "f",
    date_of_join: "2017-04-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 5. NG Tin Chun (matches member N00005)
Record({
  $id: Now.ID["hcms_staff_005"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10005",
    name_en: "NG Tin Chun",
    department: "Customer",
    section: "Customer Service Centre",
    position: "Customer Service Officer",
    sex: "m",
    date_of_join: "2019-09-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 6. WONG Cheryl (matches member W00006)
Record({
  $id: Now.ID["hcms_staff_006"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10006",
    name_en: "WONG Cheryl",
    department: "Membership Services",
    section: "Member Relations",
    position: "Membership Officer",
    sex: "f",
    date_of_join: "2018-01-15",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 7. LI Marcus (matches member L00007)
Record({
  $id: Now.ID["hcms_staff_007"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10007",
    name_en: "LI Marcus",
    department: "Catering",
    section: "Banquet Operations",
    position: "Catering Supervisor",
    sex: "m",
    date_of_join: "2016-02-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 8. FUNG Amy (matches member F00008)
Record({
  $id: Now.ID["hcms_staff_008"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10008",
    name_en: "FUNG Amy",
    department: "Property",
    section: "Facilities Management",
    position: "Property Executive",
    sex: "f",
    date_of_join: "2020-06-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 9. SIN Ka Ming (matches member S00009)
Record({
  $id: Now.ID["hcms_staff_009"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10009",
    name_en: "SIN Ka Ming",
    department: "Charities",
    section: "Community Programmes",
    position: "Programme Coordinator",
    sex: "m",
    date_of_join: "2017-11-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 10. KWOK Raymond (matches member K00010)
Record({
  $id: Now.ID["hcms_staff_010"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10010",
    name_en: "KWOK Raymond",
    department: "Finance",
    section: "Financial Planning",
    position: "Senior Accountant",
    sex: "m",
    date_of_join: "2015-11-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 11. CHENG Siu Wai (matches member C00011)
Record({
  $id: Now.ID["hcms_staff_011"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10011",
    name_en: "CHENG Siu Wai",
    department: "Information Technology",
    section: "Infrastructure",
    position: "Systems Administrator",
    sex: "m",
    date_of_join: "2018-05-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 12. LAM Jennifer (matches member L00012)
Record({
  $id: Now.ID["hcms_staff_012"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10012",
    name_en: "LAM Jennifer",
    department: "Racing",
    section: "Handicapping",
    position: "Racing Analyst",
    sex: "f",
    date_of_join: "2017-01-15",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 13. MAK Chi Hung (matches member M00013)
Record({
  $id: Now.ID["hcms_staff_013"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10013",
    name_en: "MAK Chi Hung",
    department: "Wagering",
    section: "Wagering Products",
    position: "Product Analyst",
    sex: "m",
    date_of_join: "2019-03-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 14. TAM Wing Sum (matches member T00014)
Record({
  $id: Now.ID["hcms_staff_014"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10014",
    name_en: "TAM Wing Sum",
    department: "Customer",
    section: "Customer Operations",
    position: "Team Leader",
    sex: "m",
    date_of_join: "2017-08-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 15. LO Hoi Yan (matches member L00015)
Record({
  $id: Now.ID["hcms_staff_015"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10015",
    name_en: "LO Hoi Yan",
    department: "HR",
    section: "Compensation & Benefits",
    position: "HR Assistant",
    sex: "f",
    date_of_join: "2020-11-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// ============================================================
// Non-member staff (not yet registered as club members)
// ============================================================

// 16. YUEN Chi Ming
Record({
  $id: Now.ID["hcms_staff_041"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10041",
    name_en: "YUEN Chi Ming",
    department: "Information Technology",
    section: "Cybersecurity",
    position: "Security Analyst",
    sex: "m",
    date_of_join: "2023-04-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 17. POON Ka Yi
Record({
  $id: Now.ID["hcms_staff_042"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10042",
    name_en: "POON Ka Yi",
    department: "Racing",
    section: "Stewards",
    position: "Stipendiary Steward",
    sex: "f",
    date_of_join: "2022-09-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 18. LEUNG Sze Man
Record({
  $id: Now.ID["hcms_staff_043"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10043",
    name_en: "LEUNG Sze Man",
    department: "Customer",
    section: "Digital Services",
    position: "Service Designer",
    sex: "f",
    date_of_join: "2024-01-15",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 19. SHAM Wing Kit
Record({
  $id: Now.ID["hcms_staff_044"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10044",
    name_en: "SHAM Wing Kit",
    department: "HR",
    section: "Learning & Development",
    position: "Training Officer",
    sex: "m",
    date_of_join: "2023-07-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});

// 20. TO Mei Wah
Record({
  $id: Now.ID["hcms_staff_045"],
  table: "x_snc_social_club_hcms_staff",
  data: {
    employee_no: "E10045",
    name_en: "TO Mei Wah",
    department: "Finance",
    section: "Accounts Payable",
    position: "Finance Officer",
    sex: "f",
    date_of_join: "2024-03-01",
    status: "active",
    last_sync_date: "2025-12-01 00:00:00",
  },
  $meta: { installMethod: "demo" },
});
