export type EventType = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventType[] = [
  {
    image: "/images/event1.png",
    title: "DevCon Manila 2026",
    slug: "devcon-manila-2026",
    location: "SMX Convention Center, Manila",
    date: "June 15, 2026",
    time: "9:00 AM - 5:00 PM",
  },
  {
    image: "/images/event2.png",
    title: "Philippine Web Developers Meetup",
    slug: "ph-web-dev-meetup",
    location: "Bonifacio Global City, Taguig",
    date: "July 3, 2026",
    time: "6:00 PM - 9:00 PM",
  },
  {
    image: "/images/event3.png",
    title: "AI & Machine Learning Summit",
    slug: "ai-ml-summit-ph",
    location: "Cebu IT Park, Cebu City",
    date: "August 10, 2026",
    time: "10:00 AM - 4:00 PM",
  },
  {
    image: "/images/event4.png",
    title: "Startup Hackathon 2026",
    slug: "startup-hackathon-2026",
    location: "DLSU Manila",
    date: "September 5, 2026",
    time: "8:00 AM - 8:00 PM",
  },
  {
    image: "/images/event5.png",
    title: "Next.js Philippines Conference",
    slug: "nextjs-ph-conference",
    location: "UP Diliman, Quezon City",
    date: "October 18, 2026",
    time: "9:00 AM - 6:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "Tech Career Fair 2026",
    slug: "tech-career-fair-2026",
    location: "World Trade Center, Pasay",
    date: "November 12, 2026",
    time: "10:00 AM - 5:00 PM",
  },
];
