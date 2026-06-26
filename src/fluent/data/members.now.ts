import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// === Normal Members (1-24) ===

// 1. CHAN Wai Lun
Record({
  $id: Now.ID["member_001"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00001",
    name: "CHAN Wai Lun",
    employee_no: "E10001",
    class_code: "staff",
    member_start_date: "2019-03-01",
    subscription_start_date: "2019-03-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "91234567",
    private_email: "wailun.chan@personal.com",
    office_phone: "29661001",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2019-03-01",
  },
  $meta: { installMethod: "demo" },
});

// 2. LEUNG Ka Yee
Record({
  $id: Now.ID["member_002"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00002",
    name: "LEUNG Ka Yee",
    employee_no: "E10002",
    class_code: "staff",
    member_start_date: "2020-06-15",
    subscription_start_date: "2020-06-15",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "HR",
    mobile: "92345678",
    private_email: "kayee.leung@personal.com",
    office_phone: "29661002",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2020-06-15",
  },
  $meta: { installMethod: "demo" },
});

// 3. TSANG David
Record({
  $id: Now.ID["member_003"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "T00003",
    name: "TSANG David",
    employee_no: "E10003",
    class_code: "staff",
    member_start_date: "2018-01-10",
    subscription_start_date: "2018-01-10",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Racing",
    mobile: "93456789",
    private_email: "david.tsang@personal.com",
    office_phone: "29661003",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 4. HO Priscilla
Record({
  $id: Now.ID["member_004"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "H00004",
    name: "HO Priscilla",
    employee_no: "E10004",
    class_code: "staff",
    member_start_date: "2019-09-01",
    subscription_start_date: "2019-09-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Wagering",
    mobile: "94567890",
    private_email: "priscilla.ho@personal.com",
    office_phone: "29661004",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2019-09-01",
  },
  $meta: { installMethod: "demo" },
});

// 5. NG Tin Chun
Record({
  $id: Now.ID["member_005"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "N00005",
    name: "NG Tin Chun",
    employee_no: "E10005",
    class_code: "staff",
    member_start_date: "2021-02-01",
    subscription_start_date: "2021-02-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Customer",
    mobile: "95678901",
    private_email: "tinchun.ng@personal.com",
    office_phone: "29661005",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2021-02-01",
  },
  $meta: { installMethod: "demo" },
});

// 6. WONG Cheryl
Record({
  $id: Now.ID["member_006"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "W00006",
    name: "WONG Cheryl",
    employee_no: "E10006",
    class_code: "staff",
    member_start_date: "2020-04-01",
    subscription_start_date: "2020-04-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Membership Services",
    mobile: "96789012",
    private_email: "cheryl.wong@personal.com",
    office_phone: "29661006",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 7. LI Marcus
Record({
  $id: Now.ID["member_007"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00007",
    name: "LI Marcus",
    employee_no: "E10007",
    class_code: "staff",
    member_start_date: "2018-07-01",
    subscription_start_date: "2018-07-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Catering",
    mobile: "97890123",
    private_email: "marcus.li@personal.com",
    office_phone: "29661007",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2018-07-01",
  },
  $meta: { installMethod: "demo" },
});

// 8. FUNG Amy
Record({
  $id: Now.ID["member_008"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "F00008",
    name: "FUNG Amy",
    employee_no: "E10008",
    class_code: "contract",
    member_start_date: "2022-01-15",
    subscription_start_date: "2022-01-15",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Property",
    mobile: "98901234",
    private_email: "amy.fung@personal.com",
    office_phone: "29661008",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 9. SIN Ka Ming
Record({
  $id: Now.ID["member_009"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "S00009",
    name: "SIN Ka Ming",
    employee_no: "E10009",
    class_code: "staff",
    member_start_date: "2019-11-01",
    subscription_start_date: "2019-11-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Charities",
    mobile: "90012345",
    private_email: "kaming.sin@personal.com",
    office_phone: "29661009",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2019-11-01",
  },
  $meta: { installMethod: "demo" },
});

// 10. KWOK Raymond
Record({
  $id: Now.ID["member_010"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "K00010",
    name: "KWOK Raymond",
    employee_no: "E10010",
    class_code: "staff",
    member_start_date: "2018-05-01",
    subscription_start_date: "2018-05-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Finance",
    mobile: "91123456",
    private_email: "raymond.kwok@personal.com",
    office_phone: "29661010",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2018-05-01",
  },
  $meta: { installMethod: "demo" },
});

// 11. CHENG Siu Wai (manual_card)
Record({
  $id: Now.ID["member_011"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00011",
    name: "CHENG Siu Wai",
    employee_no: "E10011",
    manual_card: true,
    class_code: "staff",
    member_start_date: "2020-08-01",
    subscription_start_date: "2020-08-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "92234567",
    private_email: "siuwai.cheng@personal.com",
    office_phone: "29661011",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 12. LAM Jennifer
Record({
  $id: Now.ID["member_012"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00012",
    name: "LAM Jennifer",
    employee_no: "E10012",
    class_code: "staff",
    member_start_date: "2019-04-01",
    subscription_start_date: "2019-04-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Racing",
    mobile: "93345678",
    private_email: "jennifer.lam@personal.com",
    office_phone: "29661012",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2019-04-01",
  },
  $meta: { installMethod: "demo" },
});

// 13. MAK Chi Hung
Record({
  $id: Now.ID["member_013"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "M00013",
    name: "MAK Chi Hung",
    employee_no: "E10013",
    class_code: "staff",
    member_start_date: "2021-06-01",
    subscription_start_date: "2021-06-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Wagering",
    mobile: "94456789",
    private_email: "chihung.mak@personal.com",
    office_phone: "29661013",
    working_location: "Sha Tin",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 14. TAM Wing Sum
Record({
  $id: Now.ID["member_014"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "T00014",
    name: "TAM Wing Sum",
    employee_no: "E10014",
    class_code: "staff",
    member_start_date: "2020-01-15",
    subscription_start_date: "2020-01-15",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Customer",
    mobile: "95567890",
    private_email: "wingsum.tam@personal.com",
    office_phone: "29661014",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2020-01-15",
  },
  $meta: { installMethod: "demo" },
});

// 15. LO Hoi Yan
Record({
  $id: Now.ID["member_015"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00015",
    name: "LO Hoi Yan",
    employee_no: "E10015",
    class_code: "contract",
    member_start_date: "2022-03-01",
    subscription_start_date: "2022-03-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "HR",
    mobile: "96678901",
    private_email: "hoiyan.lo@personal.com",
    office_phone: "29661015",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 16. YIP Patrick
Record({
  $id: Now.ID["member_016"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "Y00016",
    name: "YIP Patrick",
    employee_no: "E10016",
    class_code: "staff",
    member_start_date: "2019-01-01",
    subscription_start_date: "2019-01-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "97789012",
    private_email: "patrick.yip@personal.com",
    office_phone: "29661016",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2019-01-01",
  },
  $meta: { installMethod: "demo" },
});

// 17. CHEUNG Kit Man
Record({
  $id: Now.ID["member_017"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00017",
    name: "CHEUNG Kit Man",
    employee_no: "E10017",
    class_code: "staff",
    member_start_date: "2021-09-01",
    subscription_start_date: "2021-09-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Catering",
    mobile: "98890123",
    private_email: "kitman.cheung@personal.com",
    office_phone: "29661017",
    working_location: "Sha Tin",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 18. TSE Betty (Easter egg admin)
Record({
  $id: Now.ID["member_018"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "T00018",
    name: "TSE Betty",
    employee_no: "E10018",
    class_code: "staff",
    member_start_date: "2018-09-01",
    subscription_start_date: "2018-09-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Finance",
    mobile: "90901234",
    private_email: "betty.tse@personal.com",
    office_phone: "29661018",
    working_location: "Central Office",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2018-09-01",
  },
  $meta: { installMethod: "demo" },
});

// 19. AU Mei Ling
Record({
  $id: Now.ID["member_019"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "A00019",
    name: "AU Mei Ling",
    employee_no: "E10019",
    class_code: "staff",
    member_start_date: "2020-11-01",
    subscription_start_date: "2020-11-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Membership Services",
    mobile: "91012345",
    private_email: "meiling.au@personal.com",
    office_phone: "29661019",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2020-11-01",
  },
  $meta: { installMethod: "demo" },
});

// 20. PANG Derek
Record({
  $id: Now.ID["member_020"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "P00020",
    name: "PANG Derek",
    employee_no: "E10020",
    class_code: "staff",
    member_start_date: "2022-05-01",
    subscription_start_date: "2022-05-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Racing",
    mobile: "92123456",
    private_email: "derek.pang@personal.com",
    office_phone: "29661020",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 21. LEE Wing Kwan
Record({
  $id: Now.ID["member_021"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00021",
    name: "LEE Wing Kwan",
    employee_no: "E10021",
    class_code: "staff",
    member_start_date: "2019-06-01",
    subscription_start_date: "2019-06-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Property",
    mobile: "93234567",
    private_email: "wingkwan.lee@personal.com",
    office_phone: "29661021",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2019-06-01",
  },
  $meta: { installMethod: "demo" },
});

// 22. TANG Jessica
Record({
  $id: Now.ID["member_022"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "T00022",
    name: "TANG Jessica",
    employee_no: "E10022",
    class_code: "staff",
    member_start_date: "2020-02-01",
    subscription_start_date: "2020-02-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Wagering",
    mobile: "94345678",
    private_email: "jessica.tang@personal.com",
    office_phone: "29661022",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2020-02-01",
  },
  $meta: { installMethod: "demo" },
});

// 23. HUNG Chi Wai (manual_card)
Record({
  $id: Now.ID["member_023"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "H00023",
    name: "HUNG Chi Wai",
    employee_no: "E10023",
    manual_card: true,
    class_code: "contract",
    member_start_date: "2023-01-15",
    subscription_start_date: "2023-01-15",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "95456789",
    private_email: "chiwai.hung@personal.com",
    office_phone: "29661023",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 24. WONG Ming Yin
Record({
  $id: Now.ID["member_024"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "W00024",
    name: "WONG Ming Yin",
    employee_no: "E10024",
    class_code: "staff",
    member_start_date: "2021-03-01",
    subscription_start_date: "2021-03-01",
    subscription_paid_through: "2025-12-31",
    current_status: "normal",
    category: "regular",
    member_type: "family",
    department: "Customer",
    mobile: "96567890",
    private_email: "mingyin.wong@personal.com",
    office_phone: "29661024",
    working_location: "Sha Tin",
    gym_member: true,
    gym_location: "st",
    gym_start_date: "2021-03-01",
  },
  $meta: { installMethod: "demo" },
});

// === Pending Members (25-29) ===

// 25. CHOW Kin Wah
Record({
  $id: Now.ID["member_025"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00025",
    name: "CHOW Kin Wah",
    employee_no: "E10025",
    class_code: "staff",
    member_start_date: "2024-11-01",
    subscription_start_date: "2024-11-01",
    current_status: "pending",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "97678901",
    private_email: "kinwah.chow@personal.com",
    office_phone: "29661025",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 26. YEUNG Fiona
Record({
  $id: Now.ID["member_026"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "Y00026",
    name: "YEUNG Fiona",
    employee_no: "E10026",
    class_code: "staff",
    member_start_date: "2024-10-15",
    subscription_start_date: "2024-10-15",
    current_status: "pending",
    category: "regular",
    member_type: "individual",
    department: "Racing",
    mobile: "98789012",
    private_email: "fiona.yeung@personal.com",
    office_phone: "29661026",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 27. LAI Chi Ho
Record({
  $id: Now.ID["member_027"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00027",
    name: "LAI Chi Ho",
    employee_no: "E10027",
    class_code: "staff",
    member_start_date: "2024-12-01",
    subscription_start_date: "2024-12-01",
    current_status: "pending",
    category: "regular",
    member_type: "individual",
    department: "HR",
    mobile: "90890123",
    private_email: "chiho.lai@personal.com",
    office_phone: "29661027",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 28. SO Wing Han
Record({
  $id: Now.ID["member_028"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "S00028",
    name: "SO Wing Han",
    employee_no: "E10028",
    class_code: "staff",
    member_start_date: "2024-09-01",
    subscription_start_date: "2024-09-01",
    current_status: "pending",
    category: "regular",
    member_type: "individual",
    department: "Finance",
    mobile: "91901234",
    private_email: "winghan.so@personal.com",
    office_phone: "29661028",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 29. TONG Alan
Record({
  $id: Now.ID["member_029"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "T00029",
    name: "TONG Alan",
    employee_no: "E10029",
    class_code: "contract",
    member_start_date: "2024-11-15",
    subscription_start_date: "2024-11-15",
    current_status: "pending",
    category: "regular",
    member_type: "individual",
    department: "Catering",
    mobile: "92012345",
    private_email: "alan.tong@personal.com",
    office_phone: "29661029",
    working_location: "Sha Tin",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// === Cancelled Members (30-33) ===

// 30. IP Siu Ming
Record({
  $id: Now.ID["member_030"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "I00030",
    name: "IP Siu Ming",
    employee_no: "E10030",
    class_code: "staff",
    member_start_date: "2019-05-01",
    subscription_start_date: "2019-05-01",
    subscription_paid_through: "2024-06-30",
    termination_date: "2024-06-30",
    current_status: "cancelled",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "93123456",
    private_email: "siuming.ip@personal.com",
    office_phone: "29661030",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 31. MOK Lai Shan
Record({
  $id: Now.ID["member_031"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "M00031",
    name: "MOK Lai Shan",
    employee_no: "E10031",
    class_code: "staff",
    member_start_date: "2020-03-01",
    subscription_start_date: "2020-03-01",
    subscription_paid_through: "2024-09-30",
    termination_date: "2024-09-30",
    current_status: "cancelled",
    category: "regular",
    member_type: "individual",
    department: "Customer",
    mobile: "94234567",
    private_email: "laishan.mok@personal.com",
    office_phone: "29661031",
    working_location: "Sha Tin",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 32. FAN Ho Yin
Record({
  $id: Now.ID["member_032"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "F00032",
    name: "FAN Ho Yin",
    employee_no: "E10032",
    class_code: "staff",
    member_start_date: "2018-11-01",
    subscription_start_date: "2018-11-01",
    subscription_paid_through: "2023-12-31",
    termination_date: "2023-12-31",
    current_status: "cancelled",
    category: "regular",
    member_type: "individual",
    department: "Property",
    mobile: "95345678",
    private_email: "hoyin.fan@personal.com",
    office_phone: "29661032",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 33. SHUM Kai Chung
Record({
  $id: Now.ID["member_033"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "S00033",
    name: "SHUM Kai Chung",
    employee_no: "E10033",
    class_code: "staff",
    member_start_date: "2019-08-01",
    subscription_start_date: "2019-08-01",
    subscription_paid_through: "2024-03-31",
    termination_date: "2024-03-31",
    current_status: "cancelled",
    category: "regular",
    member_type: "individual",
    department: "HR",
    mobile: "96456789",
    private_email: "kaichung.shum@personal.com",
    office_phone: "29661033",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// === Resigned Members (34-36) ===

// 34. CHAN Mei Fong
Record({
  $id: Now.ID["member_034"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00034",
    name: "CHAN Mei Fong",
    employee_no: "E10034",
    class_code: "staff",
    member_start_date: "2018-04-01",
    subscription_start_date: "2018-04-01",
    subscription_paid_through: "2024-08-31",
    termination_date: "2024-08-31",
    current_status: "resigned",
    category: "regular",
    member_type: "individual",
    department: "Racing",
    mobile: "97567890",
    private_email: "meifong.chan@personal.com",
    office_phone: "29661034",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 35. WONG Kam Shing
Record({
  $id: Now.ID["member_035"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "W00035",
    name: "WONG Kam Shing",
    employee_no: "E10035",
    class_code: "staff",
    member_start_date: "2019-02-01",
    subscription_start_date: "2019-02-01",
    subscription_paid_through: "2024-05-31",
    termination_date: "2024-05-31",
    current_status: "resigned",
    category: "regular",
    member_type: "individual",
    department: "Finance",
    mobile: "98678901",
    private_email: "kamshing.wong@personal.com",
    office_phone: "29661035",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 36. LAU Chi Keung
Record({
  $id: Now.ID["member_036"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00036",
    name: "LAU Chi Keung",
    employee_no: "E10036",
    class_code: "staff",
    member_start_date: "2020-07-01",
    subscription_start_date: "2020-07-01",
    subscription_paid_through: "2025-01-31",
    termination_date: "2025-01-31",
    current_status: "resigned",
    category: "regular",
    member_type: "individual",
    department: "Wagering",
    mobile: "90789012",
    private_email: "chikeung.lau@personal.com",
    office_phone: "29661036",
    working_location: "Sha Tin",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// === Terminated Members (37-38) ===

// 37. YAU Wing Cheung
Record({
  $id: Now.ID["member_037"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "Y00037",
    name: "YAU Wing Cheung",
    employee_no: "E10037",
    class_code: "staff",
    member_start_date: "2019-10-01",
    subscription_start_date: "2019-10-01",
    subscription_paid_through: "2024-04-30",
    termination_date: "2024-04-30",
    current_status: "terminated",
    category: "regular",
    member_type: "individual",
    department: "Information Technology",
    mobile: "91890123",
    private_email: "wingcheung.yau@personal.com",
    office_phone: "29661037",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 38. NG Siu Ping
Record({
  $id: Now.ID["member_038"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "N00038",
    name: "NG Siu Ping",
    employee_no: "E10038",
    class_code: "staff",
    member_start_date: "2020-05-01",
    subscription_start_date: "2020-05-01",
    subscription_paid_through: "2024-07-31",
    termination_date: "2024-07-31",
    current_status: "terminated",
    category: "regular",
    member_type: "individual",
    department: "Customer",
    mobile: "92901234",
    private_email: "siuping.ng@personal.com",
    office_phone: "29661038",
    working_location: "Sha Tin",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// === Retired Members (39-40) ===

// 39. LEE Wai Man
Record({
  $id: Now.ID["member_039"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "L00039",
    name: "LEE Wai Man",
    employee_no: "E10039",
    class_code: "staff",
    member_start_date: "2018-02-01",
    subscription_start_date: "2018-02-01",
    subscription_paid_through: "2025-03-31",
    termination_date: "2025-03-31",
    current_status: "retired",
    category: "regular",
    member_type: "individual",
    department: "Racing",
    mobile: "93012345",
    private_email: "waiman.lee@personal.com",
    office_phone: "29661039",
    working_location: "Happy Valley",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// 40. CHAN Kwok Wah
Record({
  $id: Now.ID["member_040"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00040",
    name: "CHAN Kwok Wah",
    employee_no: "E10040",
    class_code: "staff",
    member_start_date: "2018-06-01",
    subscription_start_date: "2018-06-01",
    subscription_paid_through: "2025-06-30",
    termination_date: "2025-06-30",
    current_status: "retired",
    category: "regular",
    member_type: "individual",
    department: "Finance",
    mobile: "94123456",
    private_email: "kwokwah.chan@personal.com",
    office_phone: "29661040",
    working_location: "Central Office",
    gym_member: false,
  },
  $meta: { installMethod: "demo" },
});

// === Special: KB Cheung (Group CIO, linked sys_user) ===

// 41. CHEUNG KB
Record({
  $id: Now.ID["member_041"],
  table: "x_snc_social_club_member",
  data: {
    member_id: "C00041",
    name: "CHEUNG KB",
    employee_no: "E10050",
    class_code: "staff",
    member_start_date: "2017-04-01",
    subscription_start_date: "2017-04-01",
    subscription_paid_through: "2026-12-31",
    current_status: "normal",
    category: "honorary",
    member_type: "family",
    department: "Information Technology",
    mobile: "90001234",
    private_email: "kb.cheung@personal.com",
    office_phone: "29661050",
    working_location: "Happy Valley",
    gym_member: true,
    gym_location: "hv",
    gym_start_date: "2017-04-01",
    sys_user: "e022f55897a2d210fc1cf4ef9153af97",
  },
  $meta: { installMethod: "demo" },
});
