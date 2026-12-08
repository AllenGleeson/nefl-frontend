export type NewsPost = {
  id: number
  title: string
  excerpt: string
  date: string
  image: string
  tags: string[]
  isFeatured?: boolean
  slug: string
}

// Helper function to generate slugs from titles
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim()
}

export const newsPosts: NewsPost[] = [
  {
    id: 1,
    title: "*WATCH* Walshestown Fc v Athboy Celtic Match Highlights",
    excerpt:
      "Watch the extended match highlights from this O Neills Sportswear Division 1 game. 8 goals captured in this game plus plenty more action.",
    date: "2025-07-31",
    image: "/images/news/news-1.webp",
    tags: ["Division 1", "Highlights", "Video"],
    isFeatured: true,
    slug: generateSlug("*WATCH* Walshestown Fc v Athboy Celtic Match Highlights"),
  },
  {
    id: 2,
    title: "*WATCH* Kentstown Rovers v Duleek FC Match Highlights",
    excerpt:
      "Extended highlights from this UHY Farrelly Dawe White Premier Division clash between local rivals. 10 goal thriller captured on SFL.TV.",
    date: "2025-07-25",
    image: "/images/news/news-2.webp",
    tags: ["Premier Division", "Highlights", "Video"],
    isFeatured: true,
    slug: generateSlug("*WATCH* Kentstown Rovers v Duleek FC Match Highlights"),
  },
  {
    id: 3,
    title: "Confirmed Fixtures",
    excerpt:
      "Upcoming fixtures including PM Blinds & Shutters Mens Challenge Cup, Fiachra O'Neill Shield, and more.",
    date: "2025-07-23",
    image: "/images/news/news-3.webp",
    tags: ["Fixtures", "Cup"],
    slug: generateSlug("Confirmed Fixtures"),
  },
  {
    id: 4,
    title: "SFL League Cup Final Preview",
    excerpt:
      "Parkvilla FC and Glenmuir FC meet in Sunday's League Cup final at Summit Park. Form, team news and what each side needs to do to lift the cup.",
    date: "2025-07-20",
    image: "/images/news/news-4.webp",
    tags: ["Cup Final", "Preview", "Parkvilla FC", "Glenmuir FC"],
    slug: generateSlug("SFL League Cup Final Preview"),
  },
  {
    id: 5,
    title: "Player Registration Window Now Open",
    excerpt:
      "Clubs have until 31 August to register players for the new season. Everything club secretaries need to know about forms, fees and deadlines.",
    date: "2025-07-18",
    image: "/images/news/news-5.webp",
    tags: ["Registration", "Clubs", "Deadlines"],
    slug: generateSlug("Player Registration Window Now Open"),
  },
  {
    id: 6,
    title: "Title Race Heats Up",
    excerpt:
      "With five rounds to go, three clubs are separated by just two points at the top of the Premier Division. We look at the run-in for each contender.",
    date: "2025-07-15",
    image: "/images/news/news-6.webp",
    tags: ["Premier Division", "Title Race", "Analysis"],
    isFeatured: true,
    slug: generateSlug("Title Race Heats Up"),
  },
  {
    id: 7,
    title: "Volunteer of the Year Nominations Open",
    excerpt:
      "Every club relies on its volunteers. Nominate the person who keeps your club going, from marking lines to running the tea hut.",
    date: "2025-07-12",
    image: "/images/news/news-9.webp",
    tags: ["Volunteers", "Awards", "Community"],
    slug: generateSlug("Volunteer of the Year Nominations Open"),
  },
  {
    id: 8,
    title: "Match Report: Torro United 3-7 Carrick Rovers",
    excerpt:
      "A ten-goal thriller as Carrick Rovers came from behind to win away from home, with four goals in a frantic last twenty minutes.",
    date: "2025-07-10",
    image: "/images/news/news-10.webp",
    tags: ["Match Report", "Torro United FC", "Carrick Rovers AFC"],
    slug: generateSlug("Match Report: Torro United 3-7 Carrick Rovers"),
  },
  {
    id: 9,
    title: "Weekend Fixtures: Pitch Inspections Due",
    excerpt:
      "After heavy rain this week, several weekend fixtures depend on pitch inspections. Check with your club before travelling.",
    date: "2025-07-08",
    image: "/images/news/news-11.webp",
    tags: ["Fixtures", "Weather", "Pitch Inspections"],
    slug: generateSlug("Weekend Fixtures: Pitch Inspections Due"),
  },
  {
    id: 10,
    title: "From Under-12s to the First Team",
    excerpt:
      "Many first-team players across the league came up through their club's underage sections. Three clubs share how they keep young players involved.",
    date: "2025-07-05",
    image: "/images/news/news-1.webp",
    tags: ["Youth", "Development", "Clubs"],
    slug: generateSlug("From Under-12s to the First Team"),
  },
  {
    id: 11,
    title: "Referee Spotlight: Meet the Officials",
    excerpt:
      "Get to know the volunteer referees who keep the game fair every weekend, and find out how to take the referee course yourself.",
    date: "2025-07-02",
    image: "/images/news/news-2.webp",
    tags: ["Referees", "Officials", "Spotlight"],
    slug: generateSlug("Referee Spotlight: Meet the Officials"),
  },
  {
    id: 12,
    title: "Summit Park Pitch Upgrades Complete",
    excerpt:
      "New drainage, floodlights and dressing rooms at Summit Park mean more games can go ahead through the winter months.",
    date: "2025-06-28",
    image: "/images/news/news-3.webp",
    tags: ["Summit Park", "Facilities", "Upgrades"],
    slug: generateSlug("Summit Park Pitch Upgrades Complete"),
  },
  {
    id: 13,
    title: "Community Outreach Programme",
    excerpt:
      "SFL clubs are running free football clinics, school visits and charity matches this summer. Find out what's happening near you.",
    date: "2025-06-25",
    image: "/images/news/news-4.webp",
    tags: ["Community", "Outreach", "Charity"],
    slug: generateSlug("Community Outreach Programme"),
  },
  {
    id: 14,
    title: "Women's League Expansion",
    excerpt:
      "The women's section grows again next season with two new clubs and an extra division, giving more players a game every weekend.",
    date: "2025-06-22",
    image: "/images/news/news-5.webp",
    tags: ["Women's Football", "Expansion", "Growth"],
    slug: generateSlug("Women's League Expansion"),
  },
  {
    id: 15,
    title: "Results Now Submitted Online",
    excerpt:
      "Club secretaries can now submit results online within an hour of full time, so league tables update on the same day.",
    date: "2025-06-20",
    image: "/images/news/news-6.webp",
    tags: ["Results", "Clubs", "Online"],
    slug: generateSlug("Results Now Submitted Online"),
  },
  {
    id: 16,
    title: "Bring a Friend to Matchday",
    excerpt:
      "Free entry for newcomers at participating clubs this month. Come along, support your local team and see what the league is all about.",
    date: "2025-06-18",
    image: "/images/news/news-9.webp",
    tags: ["Supporters", "Matchday", "Community"],
    slug: generateSlug("Bring a Friend to Matchday"),
  },
  {
    id: 17,
    title: "Season Awards Night",
    excerpt:
      "The annual SFL awards night celebrates the players, managers, referees and volunteers who made the season. Full list of winners inside.",
    date: "2025-06-15",
    image: "/images/news/news-10.webp",
    tags: ["Awards", "Winners", "Season"],
    slug: generateSlug("Season Awards Night"),
  },
  {
    id: 18,
    title: "Pre-Season Training Begins",
    excerpt:
      "Clubs are back on the training pitch as preparations for the new season get underway, and many are welcoming new players to open sessions.",
    date: "2025-06-12",
    image: "/images/news/news-11.webp",
    tags: ["Pre-Season", "Training", "New Players"],
    slug: generateSlug("Pre-Season Training Begins"),
  },
  {
    id: 19,
    title: "Inter-League Cup: Squad Announced",
    excerpt:
      "The SFL representative squad has been named for this year's inter-league cup, with players selected from twelve member clubs.",
    date: "2025-06-10",
    image: "/images/news/news-1.webp",
    tags: ["Inter-League", "Representative Team", "Squad"],
    slug: generateSlug("Inter-League Cup: Squad Announced"),
  },
  {
    id: 20,
    title: "Free Coaching Courses for Club Coaches",
    excerpt:
      "A new programme of free courses helps club coaches at every level, from first-time volunteers to experienced managers.",
    date: "2025-06-08",
    image: "/images/news/news-2.webp",
    tags: ["Coaching", "Development", "Courses"],
    slug: generateSlug("Free Coaching Courses for Club Coaches"),
  },
]