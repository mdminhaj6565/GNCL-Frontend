import { NavbarItem } from "@/types";

export const NAVBAR_DATA: NavbarItem[] = [
  {
    id: 1,
    name: "Home",
    url: "/",
  },
  {
    id: 6,
    name: "About Us",
    url: "#",
    children: [
      {
        id: 61,
        name: "club history",
        url: "/about-us/club-history",
      },
      {
        id: 62,
        name: "Board of directors",
        url: "/about-us/board-of-directors",
      },
      {
        id: 63,
        name: "Founder members",
        url: "/about-us/founder-members",
      },
      {
        id: 64,
        name: "About President",
        url: "/about-us/about-president",
      },
    ],
  },
  {
    id: 2,
    name: "Facilities",
    url: "#",
    children: [
      {
        id: 21,
        name: "Accommodation",
        url: "/facilities/accommodation",
      },
      {
        id: 22,
        name: "Swimming Pool",
        url: "/facilities/swimming-pool",
      },
      {
        id: 23,
        name: "Healthcare & Gym",
        url: "/facilities/health-gym",
      },
      {
        id: 24,
        name: "Billiard & Smoking",
        url: "/facilities/billiard-smoking",
      },
      {
        id: 25,
        name: "Restaurant",
        url: "/facilities/restaurant",
      },
      {
        id: 26,
        name: "Library",
        url: "/facilities/library",
      },
      {
        id: 27,
        name: "Salon",
        url: "/facilities/salon",
      },
      {
        id: 28,
        name: "Beauty Parlor",
        url: "/facilities/beauty-parlor",
      },
      {
        id: 29,
        name: "Lounges (Party)",
        url: "/facilities/different-lounges",
      },
      {
        id: 30,
        name: "Laundry",
        url: "/facilities/laundry",
      },
      {
        id: 31,
        name: "Coffee Lounge",
        url: "/facilities/coffee-lounge",
      },
      {
        id: 32,
        name: "Card room",
        url: "/facilities/card-room",
      },
      {
        id: 33,
        name: "Bar Service",
        url: "/facilities/bar-service",
      },
      {
        id: 34,
        name: "Banquet Hall",
        url: "/facilities/banquet-hall",
      },
    ],
  },
  {
    id: 3,
    name: "Event",
    url: "#",
    children: [
      {
        id: 31,
        name: "Running event",
        url: "/events/running-events",
      },
      {
        id: 32,
        name: "Upcoming event",
        url: "/events/upcoming-events",
      },
      {
        id: 33,
        name: "Past event",
        url: "/events/past-events",
      },
    ],
  },
  {
    id: 7,
    name: "Contact Us",
    url: "/contact-us",
  },
  {
    id: 4,
    name: "Gallery",
    url: "#",
    children: [
      {
        id: 41,
        name: "Memberships",
        url: "/gallery/memberships",
      },
      {
        id: 42,
        name: "Reservation",
        url: "/gallery/reservation",
      },
      {
        id: 43,
        name: "Menu",
        url: "/gallery/menu",
      },
    ],
  },
  {
    id: 5,
    name: "Notice Board",
    url: "/notice-board",
  },
  {
    id: 8,
    name: "Web Mail",
    url: "https://gnclbd.com:2096/",
  },
];
