import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// Event 1: Annual Spring Dinner 2026
Record({
  $id: Now.ID["event_spring_dinner"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Annual Spring Dinner 2026",
    status: "published",
    capacity: 600,
    enrollment_start: "2026-05-01 00:00:00",
    enrollment_end: "2026-07-31 23:59:59",
    event_date: "2026-08-15",
    description: "Annual Spring Dinner celebrating the Year of the Horse. Featuring live entertainment, lucky draw, and gourmet Chinese banquet.",
    declaration: "I acknowledge that photography and video recording will take place during this event.",
  },
  $meta: { installMethod: "demo" },
});

// Event 2: Tokyo Cherry Blossom Tour
Record({
  $id: Now.ID["event_tokyo_tour"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Tokyo Cherry Blossom Tour",
    status: "published",
    capacity: 40,
    enrollment_start: "2026-05-15 00:00:00",
    enrollment_end: "2026-08-31 23:59:59",
    event_date: "2026-10-05",
    description: "5-day guided tour to Tokyo during peak cherry blossom season. Includes flights, accommodation, and guided tours.",
    declaration: "I confirm my passport is valid for at least 6 months beyond the travel date.",
  },
  $meta: { installMethod: "demo" },
});

// Event 3: Yoga Beginner Class (Q3)
Record({
  $id: Now.ID["event_yoga_q2"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Yoga Beginner Class (Q3)",
    status: "published",
    capacity: 25,
    enrollment_start: "2026-05-01 00:00:00",
    enrollment_end: "2026-07-31 23:59:59",
    event_date: "2026-07-15",
    is_fitness_class: true,
    description: "12-week beginner yoga course at Happy Valley clubhouse. Every Wednesday 6:30-7:30pm.",
  },
  $meta: { installMethod: "demo" },
});

// Event 4: Family Day at Ocean Park
Record({
  $id: Now.ID["event_family_day"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Family Day at Ocean Park",
    status: "published",
    capacity: 200,
    enrollment_start: "2026-05-10 00:00:00",
    enrollment_end: "2026-08-31 23:59:59",
    event_date: "2026-09-20",
    description: "A fun-filled family day at Ocean Park with exclusive access to VIP areas.",
    declaration: "I consent to photography and video recording of my family members during this event.",
  },
  $meta: { installMethod: "demo" },
});

// Event 5: Wine Tasting Evening
Record({
  $id: Now.ID["event_wine_tasting"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Wine Tasting Evening",
    status: "published",
    capacity: 50,
    enrollment_start: "2026-05-01 00:00:00",
    enrollment_end: "2026-07-15 23:59:59",
    event_date: "2026-07-28",
    description: "An evening of fine wine tasting featuring selections from Bordeaux and Burgundy.",
    declaration: "I confirm that I am 18 years of age or above.",
  },
  $meta: { installMethod: "demo" },
});

// Event 6: Hiking Day - Dragon's Back (Draft)
Record({
  $id: Now.ID["event_hiking"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Hiking Day - Dragon's Back",
    status: "draft",
    capacity: 30,
    description: "A guided hiking adventure along the famous Dragon's Back trail on Hong Kong Island.",
  },
  $meta: { installMethod: "demo" },
});

// Event 7: Photography Workshop
Record({
  $id: Now.ID["event_photography"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Photography Workshop",
    status: "published",
    capacity: 20,
    enrollment_start: "2025-09-01 00:00:00",
    enrollment_end: "2025-10-15 23:59:59",
    event_date: "2025-11-01",
    description: "Half-day photography workshop covering composition, lighting, and post-processing.",
  },
  $meta: { installMethod: "demo" },
});

// Event 8: Christmas Carnival 2026 (Draft)
Record({
  $id: Now.ID["event_christmas"],
  table: "x_snc_social_club_event",
  data: {
    event_name: "Christmas Carnival 2026",
    status: "draft",
    capacity: 500,
    description: "Annual Christmas celebration with games, performances, Santa meet-and-greet, and festive food stalls.",
    event_date: "2026-12-20",
  },
  $meta: { installMethod: "demo" },
});
