export const HACKATHON_DETAILS = {
  name: "HackVerse 2026",
  edition: "4th Annual Edition",
  tagline: "Build the Next Era of Intelligent Tech",
  description: "Join 500+ top developers, designers, and innovators for 36 hours of non-stop building, high-octane workshops, $15,000+ in cash prizes, and mentorship from industry pioneers.",
  startDate: "2026-11-15T09:00:00",
  endDate: "2026-11-17T18:00:00",
  displayDate: "November 15–17, 2026",
  location: "Tech Innovation Hub & Virtual",
  prizePool: "$15,000+",
  participants: "500+",
  tracksCount: 4,
  duration: "36 Hours",
  status: "Registration Open",
};

export const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Schedule", href: "#schedule" },
  { name: "Tracks", href: "#tracks" },
  { name: "Prizes", href: "#prizes" },
  { name: "Sponsors", href: "#sponsors" },
  { name: "Gallery", href: "#gallery" },
  { name: "FAQ", href: "#faq" },
];

export const STATS = [
  { label: "Prize Pool", value: "$15,000+", icon: "Trophy" },
  { label: "Hacker Participants", value: "500+", icon: "Users" },
  { label: "Hours of Hacking", value: "36 Hrs", icon: "Clock" },
  { label: "Tracks & Categories", value: "4 Tracks", icon: "Layers" },
  { label: "Sponsors & Partners", value: "25+", icon: "Briefcase" },
];

export const TRACKS = [
  {
    id: "ai-agents",
    title: "AI & Autonomous Agents",
    icon: "Brain",
    color: "from-cyan-500 to-blue-600",
    glowColor: "rgba(6, 182, 212, 0.3)",
    description: "Build LLM applications, multi-agent frameworks, autonomous workflows, and intelligent developer tooling.",
    prizes: "$4,000 Track Pool + OpenAI Credits",
    tags: ["Next.js", "Python", "LangChain", "OpenAI", "PyTorch"],
  },
  {
    id: "web3-crypto",
    title: "Web3 & Decentralized Tech",
    icon: "Coins",
    color: "from-purple-500 to-indigo-600",
    glowColor: "rgba(139, 92, 246, 0.3)",
    description: "DeFi protocols, cross-chain applications, zero-knowledge proofs, decentralized identity, and consumer dApps.",
    prizes: "$3,500 Track Pool + Bounty Grants",
    tags: ["Solidity", "Ethers.js", "Polygon", "Solana", "ZK-Snarks"],
  },
  {
    id: "open-innovation",
    title: "Open Innovation",
    icon: "Rocket",
    color: "from-pink-500 to-rose-600",
    glowColor: "rgba(236, 72, 153, 0.3)",
    description: "No boundaries! Solve real-world challenges in Education, Sustainability, FinTech, Productivity, or Developer Experience.",
    prizes: "$3,000 Track Pool + Incubator Access",
    tags: ["FullStack", "Mobile", "IoT", "Cloud Native", "DevOps"],
  },
  {
    id: "health-bio",
    title: "HealthTech & Bio-Informatics",
    icon: "HeartPulse",
    color: "from-emerald-500 to-teal-600",
    glowColor: "rgba(16, 185, 129, 0.3)",
    description: "Utilize medical data APIs, genomic sequence processing, patient care monitoring, and mental wellness tools.",
    prizes: "$2,500 Track Pool + Research Mentorship",
    tags: ["Biopython", "React Native", "FastAPI", "FHIR API", "Data Viz"],
  },
];

export const SCHEDULE_DAYS = [
  { id: "day1", label: "Day 1: Nov 15", dateName: "Friday, Nov 15" },
  { id: "day2", label: "Day 2: Nov 16", dateName: "Saturday, Nov 16" },
  { id: "day3", label: "Day 3: Nov 17", dateName: "Sunday, Nov 17" },
];

export const SCHEDULE_EVENTS = {
  day1: [
    {
      time: "09:00 AM - 10:30 AM",
      title: "Check-in & Hacker Welcome Kit Distribution",
      description: "Get your badge, exclusive swag bag, breakfast, and meet fellow hackers in the main lounge.",
      category: "General",
      location: "Main Atrium",
    },
    {
      time: "10:30 AM - 11:30 AM",
      title: "Opening Keynote & Track Announcements",
      description: "Keynote speech by tech leaders, review of hackathon rules, judging criteria, and sponsor prompt reveals.",
      category: "Keynote",
      location: "Main Stage",
    },
    {
      time: "11:30 AM - 12:30 PM",
      title: "Team Formation & Speed Networking",
      description: "Looking for teammates? Pitch your ideas or join existing teams during our facilitated networking hour.",
      category: "Networking",
      location: "Hacker Lounge",
    },
    {
      time: "12:30 PM",
      title: "🔥 Hacking Officially Begins & Lunch Served",
      description: "Clocks start ticking! Grab hot lunch and settle into your designated team workstations.",
      category: "Hacking",
      location: "Arena 1 & 2",
    },
    {
      time: "03:00 PM - 04:00 PM",
      title: "Workshop: Building Autonomous AI Agents with Next.js",
      description: "Hands-on technical session hosted by Vercel & OpenAI engineers.",
      category: "Workshop",
      location: "Workshop Lab A",
    },
    {
      time: "08:00 PM",
      title: "Dinner & Midnight Snack Drop",
      description: "Fuel up with gourmet pizzas, energy drinks, and live DJ set in the relaxation zone.",
      category: "Social",
      location: "Dining Hall",
    },
  ],
  day2: [
    {
      time: "08:00 AM - 09:30 AM",
      title: "Breakfast & Morning Standup",
      description: "Fresh coffee, bagels, and quick progress check-ins with mentor coaches.",
      category: "General",
      location: "Dining Hall",
    },
    {
      time: "11:00 AM - 01:00 PM",
      title: "Mentor 1-on-1 Office Hours (Round 1)",
      description: "Get code reviews, pitch guidance, and architectural feedback from senior mentors.",
      category: "Mentorship",
      location: "Mentor Hub",
    },
    {
      time: "02:00 PM - 03:00 PM",
      title: "Workshop: Zero-Knowledge Proofs & Web3 Infrastructure",
      description: "Deep dive into scalable Web3 architecture and privacy primitives.",
      category: "Workshop",
      location: "Workshop Lab B",
    },
    {
      time: "05:00 PM - 06:00 PM",
      title: "Pitching 101: How to Win Hackathon Judges",
      description: "Masterclass on creating 3-minute winning video demos and slides.",
      category: "Workshop",
      location: "Main Stage",
    },
    {
      time: "09:00 PM",
      title: "Late Night Gaming Tournament & Boba Bar",
      description: "Unwind with Smash Bros, VR games, and unlimited boba tea.",
      category: "Social",
      location: "Game Lounge",
    },
  ],
  day3: [
    {
      time: "08:00 AM",
      title: "Final Countdown: 4 Hours Remaining",
      description: "Breakfast served. Finalize deployment, test edge cases, and prepare devpost submissions.",
      category: "Hacking",
      location: "All Arenas",
    },
    {
      time: "12:00 PM",
      title: "🚨 HACKING ENDS - Project Soft Freeze & Submissions",
      description: "All code must be pushed to GitHub and submission forms submitted.",
      category: "Hacking",
      location: "Online Portal",
    },
    {
      time: "01:00 PM - 03:30 PM",
      title: "Expo & Live Judging Sessions",
      description: "Teams present 3-minute demos to panel judges across track booths.",
      category: "Judging",
      location: "Exhibition Hall",
    },
    {
      time: "04:30 PM - 06:00 PM",
      title: "🏆 Grand Closing & Award Ceremony",
      description: "Winners announcement, trophy handovers, sponsor prizes, and closing photo shoot.",
      category: "Ceremony",
      location: "Main Auditorium",
    },
  ],
};

export const PRIZES = {
  grand: [
    {
      place: "1st Place",
      title: "Grand Champion",
      reward: "$6,000",
      perks: [
        "Vercel Pro 1-Year Subscriptions",
        "Direct Interview Fast-Track with Sponsor Partners",
        "Trophy & Champion Swag Pack",
        "$2,000 OpenAI API Credits",
      ],
      badge: "🥇 Winner",
      color: "from-amber-400 via-yellow-500 to-amber-600",
      borderColor: "border-yellow-500/50",
      glowColor: "rgba(245, 158, 11, 0.3)",
      rank: 1,
    },
    {
      place: "2nd Place",
      title: "Runner-Up",
      reward: "$3,500",
      perks: [
        "Cloud Hosting Credits",
        "Mentorship Session with VC Investors",
        "Runner-Up Swag Kit",
        "$1,000 API Credits",
      ],
      badge: "🥈 2nd Place",
      color: "from-slate-300 via-slate-400 to-zinc-500",
      borderColor: "border-slate-400/50",
      glowColor: "rgba(148, 163, 184, 0.3)",
      rank: 2,
    },
    {
      place: "3rd Place",
      title: "Second Runner-Up",
      reward: "$2,000",
      perks: [
        "Sponsor Gift Baskets",
        "1-on-1 Code Review Session",
        "Bronze Swag Kit",
        "$500 API Credits",
      ],
      badge: "🥉 3rd Place",
      color: "from-amber-700 via-orange-600 to-amber-800",
      borderColor: "border-amber-700/50",
      glowColor: "rgba(180, 83, 9, 0.3)",
      rank: 3,
    },
  ],
  special: [
    {
      title: "Best Solo Hacker",
      reward: "$1,000",
      description: "Awarded to the most impressive project built single-handedly.",
      icon: "User",
    },
    {
      title: "Best First-Time Hacker",
      reward: "$1,000",
      description: "Celebrating outstanding innovation from a beginner team.",
      icon: "Sparkles",
    },
    {
      title: "People's Choice Award",
      reward: "$500 + Tech Gear",
      description: "Voted live by all hackathon participants during the showcase expo.",
      icon: "Heart",
    },
    {
      title: "Best UI/UX Design",
      reward: "$1,000",
      description: "For the cleanest, slickest, and most accessible frontend user interface.",
      icon: "Palette",
    },
  ],
};

export const SPONSORS = [
  {
    tier: "Title Sponsor",
    items: [
      { name: "Vercel", logoText: "VERCEL", logoSub: "Develop. Preview. Ship.", color: "from-white to-neutral-400", tier: "Title" },
      { name: "OpenAI", logoText: "OpenAI", logoSub: "Artificial Intelligence Platform", color: "from-emerald-400 to-teal-500", tier: "Title" },
    ],
  },
  {
    tier: "Platinum Sponsors",
    items: [
      { name: "Supabase", logoText: "Supabase", logoSub: "The Open Source Firebase Alternative", color: "from-emerald-400 to-green-500", tier: "Platinum" },
      { name: "GitHub", logoText: "GitHub", logoSub: "Where the World Builds Software", color: "from-purple-400 to-indigo-500", tier: "Platinum" },
      { name: "Polygon", logoText: "Polygon", logoSub: "Decentralized Scaling Platform", color: "from-purple-500 to-pink-500", tier: "Platinum" },
    ],
  },
  {
    tier: "Gold & Silver Partners",
    items: [
      { name: "Resend", logoText: "Resend", logoSub: "Email for Developers", tier: "Gold" },
      { name: "Clerk", logoText: "Clerk", logoSub: "Authentication & User Management", tier: "Gold" },
      { name: "Stripe", logoText: "Stripe", logoSub: "Financial Infrastructure", tier: "Gold" },
      { name: "Postman", logoText: "Postman", logoSub: "API Platform", tier: "Silver" },
      { name: "Devfolio", logoText: "Devfolio", logoSub: "Hackathon Ecosystem", tier: "Silver" },
      { name: "Figma", logoText: "Figma", logoSub: "Collaborative Interface Design", tier: "Silver" },
    ],
  },
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Opening Ceremony Packed Arena",
    category: "Events",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    description: "Keynote speaker addressing over 500 hackers on day 1.",
  },
  {
    id: 2,
    title: "Late Night Coding & Collaboration",
    category: "Hacking",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    description: "Teams brainstorming and hacking late into the night.",
  },
  {
    id: 3,
    title: "1-on-1 Mentor Architecture Sessions",
    category: "Mentorship",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    description: "Senior engineer reviewing system design with a team.",
  },
  {
    id: 4,
    title: "Live Product Demos to Judges",
    category: "Judging",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    description: "Finalists presenting their live prototypes to the panel.",
  },
  {
    id: 5,
    title: "Grand Trophy Celebration",
    category: "Winners",
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    description: "1st place winners holding the HackVerse trophy.",
  },
  {
    id: 6,
    title: "VR & Gaming Lounge Break",
    category: "Social",
    src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
    description: "Hackers recharging between intense coding sessions.",
  },
];

export const FAQS = [
  {
    question: "Who can participate in HackVerse 2026?",
    answer: "HackVerse is open to all university students, recent graduates, self-taught developers, designers, and tech enthusiasts worldwide! Beginners are warmly welcomed.",
  },
  {
    question: "Is there any registration fee?",
    answer: "No! HackVerse is 100% free of charge for all accepted participants. We provide meals, swag, caffeine, hosting credits, and workshop access at zero cost.",
  },
  {
    question: "What if I don't have a team or idea?",
    answer: "No worries! We host dedicated team formation and idea speed-networking sessions right after the opening ceremony. Over 40% of hackers find their team on Day 1.",
  },
  {
    question: "What is the maximum team size?",
    answer: "Teams can range from 1 to 4 members. Solo hackers are eligible for both track prizes and the 'Best Solo Hacker' award.",
  },
  {
    question: "Can I start working on my project before the hackathon?",
    answer: "No. All code, wireframes, and implementations must be built during the 36-hour hackathon window. You may utilize open-source libraries, APIs, and frameworks.",
  },
  {
    question: "Who owns the Intellectual Property (IP) of the project?",
    answer: "You and your team retain 100% full ownership of everything you create during HackVerse. Sponsors do not claim IP rights to student projects.",
  },
];
