/**
 * PLACEHOLDER CONTENT — replace with real Office of International Relations data.
 * Every string below is intentionally marked or generic so swaps are obvious.
 */

export const chapters = [
  { id: "about", label: "01", title: "Who we are" },
  { id: "partners", label: "02", title: "Partners" },
  { id: "programs", label: "03", title: "Programs" },
  { id: "journey", label: "04", title: "Journey" },
  { id: "immigration", label: "05", title: "Immigration" },
  { id: "stories", label: "06", title: "Stories" },
  { id: "events", label: "07", title: "Events" },
  { id: "faq", label: "08", title: "FAQ" },
] as const;

/** Official IR contacts (from the IR office's immigration compliance notice). */
export const irContacts = {
  office: {
    name: "Office of International Relations",
    phone: "+91 44 3993 1686",
    phoneHref: "tel:+914439931686",
    email: "chennai.globaladmissions@vit.ac.in",
    address: [
      "Admin Block, 2nd Floor, VIT Chennai",
      "Vandalur–Kelambakkam Road, Chennai 600127",
    ],
  },
  people: [
    {
      name: "Dr. Subaji M",
      title: "Director, Global Engagement, Office of International Relations",
      phone: "+91 44 3993 1038",
      phoneHref: "tel:+914439931038",
      email: "chennai.dirge@vit.ac.in",
    },
    {
      name: "Dr. Reena Monica P",
      title: "Deputy Director, Office of International Relations",
      email: "chennai.dydirectorir@vit.ac.in",
    },
  ] as { name: string; title: string; phone?: string; phoneHref?: string; email: string }[],
};

export const immigrationContent = {
  eyebrow: "Chapter 04 — Immigration compliance",
  heading: ["Your stay in India", "begins with registration."],
  intro: [
    "Every international student at VIT Chennai, including Overseas Citizen of India (OCI) cardholders, must complete immigration formalities. These are legal requirements under Indian law. They keep your stay valid, protect your visa status, and let the University support you if you need help.",
    "To study at VIT Chennai, you must hold a valid passport (with at least 6 months of validity remaining) and a valid student visa, or an OCI/PIO card where applicable. Students cannot study on a tourist visa or any other visa type.",
    "The Office of International Relations (IR) guides you through each step.",
  ],
  registrations: [
    {
      id: "form-ii",
      name: "Form-II",
      alias: "Form S",
      what: "Registers you as an enrolled student with the authorities. Filed by the University through the portal. Your academic status is updated every three months and the form is closed when your course ends.",
      deadline: "Within 14 days of arrival",
    },
    {
      id: "form-iii",
      name: "Form-III",
      alias: "Form C",
      what: "Records where you are staying in India. Submitted by your accommodation provider: the University for on-campus students (Hostellers), your landlord or PG owner for off-campus students (Day Scholars).",
      deadline: "Within 24 hours of arrival",
    },
    {
      id: "frro",
      name: "FRRO registration",
      what: "Registration with the Foreigners Regional Registration Office through the online e-FRRO portal. OCI/PIO card holders are exempt from this process.",
      deadline: "Within 14 days of arrival",
    },
    {
      id: "form-g",
      name: "Form G",
      alias: "Research Project Form",
      what: "For PhD and other research scholars only. Describes the research project and your guide, and is signed by the University. The FRRO asks for it during registration, along with the research synopsis.",
      deadline: "Along with FRRO registration, within 14 days of arrival",
    },
  ] as { id: string; name: string; alias?: string; what: string; deadline: string }[],
  registrationNotes: [
    "Late FRRO registration can result in fines. Nationals of Nepal and Bhutan are exempt from some of these requirements.",
    "OCI or PIO cardholders who wish to do research in India need special permission from the Ministry of Home Affairs.",
  ],
  legal: {
    title: "The legal framework",
    intro:
      "In December 2025, the Department of Higher Education, Ministry of Education, issued an Office Memorandum, circulated through the University Grants Commission (UGC), on compliance by Higher Education Institutions under the new Immigration and Foreigners Act, 2025 and the Immigration and Foreigners Rules, 2025.",
    points: [
      {
        label: "Section 9 of the Act",
        text: "requires every university and educational institution admitting a foreigner to furnish information about that student to the Registration Officer, in the manner prescribed.",
      },
      {
        label: "Rule 16 of the Rules",
        text: "requires institutions to report enrolled foreign students electronically in Form-II (Form S) through the designated online portal. This applies to OCI cardholders as well.",
      },
      {
        label: "Accommodation reporting, Form-III (Form C),",
        text: "is submitted in addition for students housed in a hostel or other accommodation.",
      },
    ],
    outro:
      "VIT Chennai is therefore legally obliged to report every international student, and your cooperation with the steps below makes that possible.",
  },
  whyItMatters: [
    { label: "Legal stay", text: "registration confirms your presence in India is lawful and documented." },
    { label: "Visa extensions and renewals", text: "an incomplete registration history can block renewals." },
    { label: "Avoiding penalties", text: "late registration can mean fines or other complications." },
    { label: "Safety and support", text: "registered students can be located and assisted in an emergency." },
    { label: "Smooth travel", text: "valid records prevent problems at immigration when you leave or re-enter India." },
  ],
  visaCategories: [
    { code: "S1", purpose: "Higher studies (UG, PG)" },
    { code: "S2", purpose: "School students" },
    { code: "S3", purpose: "Short-term courses and summer programmes" },
    { code: "S4", purpose: "Research (PhD)" },
    { code: "S5", purpose: "Internship" },
  ],
  visaNote:
    "Students on a student visa may only study in India and may not take up other activities.",
  renewals: [
    "Begin renewal at least one month before your visa or registration expires.",
    "Change of address: report it to IR immediately.",
    "Absence of more than 24 hours from your registered residence may require your Form-III to be exited and re-entered on return. Inform IR before you travel.",
  ],
  frro: {
    note: "FRRO registration is completed online through the e-FRRO portal. The office address is given here for your reference.",
    address: [
      "Foreigners Regional Registration Office (FRRO), Chennai",
      "Shastri Bhawan Annexe, 26 Haddows Road",
      "Nungambakkam, Chennai 600006",
    ],
  },
};

export const impactStats = [
  { id: "partners", value: 300, suffix: "+", label: "Partner Universities" },
  { id: "countries", value: 22, suffix: "", label: "Countries" },
  { id: "students", value: 320, suffix: "+", label: "Students Sent Abroad" },
  { id: "international", value: 360, suffix: "+", label: "International Students on Campus" },
] as const;

export const aboutContent = {
  eyebrow: "Chapter 01 — Who we are",
  heading: ["Your bridge from Chennai", "to the world"],
  paragraphs: [
    // PLACEHOLDER — replace with official mission copy
    "PLACEHOLDER: The Office of International Relations at VIT Chennai connects students and faculty with universities across continents through the International Transfer Program, the Semester Abroad Program, international admissions, and collaborative research.",
    "PLACEHOLDER: From nomination letters to landing support, we guide every step so global opportunities feel close to home.",
  ],
  pillars: [
    {
      id: "mobility",
      title: "Student Mobility",
      description:
        "Study across borders without losing a step: transfer to a partner university to finish your degree, or spend a semester abroad and bring the credits home.",
      points: [
        "International Transfer Program (ITP)",
        "Semester Abroad Program (SAP)",
        "Summer & Winter Schools",
      ],
      icon: "plane" as const,
    },
    {
      id: "partnerships",
      title: "Academic Partnerships & Global Research",
      description:
        "MoUs with universities worldwide that open doors for students and faculty alike: visiting and adjunct faculty, joint labs, co-hosted workshops, grant proposals, and co-authored research.",
      points: ["MoUs & partner network", "Faculty exchange", "Joint research & workshops"],
      icon: "handshake" as const,
    },
    {
      id: "admissions",
      title: "International Admissions",
      description:
        "Students from around the world choose VIT Chennai for its globally benchmarked curriculum, research-led campus, and a welcoming, multicultural community. Our advisors walk you through applications, scholarships, visas, FRRO registration, and housing, so you arrive ready to learn.",
      points: ["UG & PG admissions", "Visa & FRRO support", "Immigration compliance"],
      icon: "globe" as const,
    },
    {
      id: "highlights",
      title: "Highlights",
      description:
        "VIT Chennai is home to a King Sejong Institute, run with the King Sejong Institute Foundation (KSIF), a Korean language and cultural centre offering Korean classes, cultural events, and a gateway to study and work opportunities in Korea.",
      points: ["King Sejong Institute Foundation (KSIF)", "Korean language classes", "Cultural programmes"],
      icon: "award" as const,
    },
  ],
  director: {
    // PLACEHOLDER — replace photo and quote (name and title are official)
    name: "Dr. Subaji M",
    title: "Director, Global Engagement, Office of International Relations",
    quote:
      "PLACEHOLDER: Our door is open to every student ready to learn beyond borders — Chennai is your launchpad.",
    photoUrl: "https://i.pravatar.cc/160?img=60",
  },
};

export type ProgramAudience = "all" | "students" | "faculty" | "research";

export const programsContent = {
  eyebrow: "Chapter 02 — Choose your path",
  heading: ["Many ways to go global,", "one place to start."],
  filters: [
    { id: "all" as const, label: "All" },
    { id: "students" as const, label: "Students" },
    { id: "faculty" as const, label: "Faculty" },
    { id: "research" as const, label: "Research" },
  ],
  items: [
    {
      id: "sap",
      title: "Semester Abroad Program (SAP)",
      description:
        "Spend a semester at a partner university and transfer the credits back to your VIT Chennai degree.",
      icon: "globe" as const,
      audience: ["students"] as ProgramAudience[],
      route: "From MAA Chennai → Partner University",
      duration: "1 semester",
      class: "UG / PG",
      href: "#contact", // TODO: program detail page
    },
    {
      id: "itp",
      title: "International Transfer Program (ITP)",
      description:
        "Begin your degree at VIT Chennai, then transfer to a partner university abroad to complete it.",
      icon: "award" as const,
      audience: ["students"] as ProgramAudience[],
      route: "From MAA Chennai → Partner University",
      duration: "Degree pathway",
      class: "UG",
      href: "#contact", // TODO: program detail page
    },
    {
      id: "summer-research",
      title: "Summer & Winter Schools · Research Internships",
      description:
        "Short, intensive programs during academic breaks, or lab placements and supervised projects with partner faculty.",
      icon: "sun" as const,
      audience: ["students", "research"] as ProgramAudience[],
      route: "From MAA Chennai → Partner University",
      duration: "2–12 weeks",
      class: "Open call · Research",
      href: "#contact", // TODO: program detail page
    },
    {
      id: "faculty-exchange",
      title: "Faculty Exchange",
      description:
        "Two-way: VIT Chennai faculty teach and collaborate at partner universities, and partner faculty join us as Adjunct Faculty.",
      icon: "users" as const,
      audience: ["faculty", "research"] as ProgramAudience[],
      route: "MAA Chennai ⇄ Partner University",
      duration: "Short visit",
      class: "Outbound faculty · Adjunct faculty",
      href: "#contact", // TODO: program detail page
    },
    {
      id: "international-admissions",
      title: "International Admissions",
      description:
        "Students from around the world join VIT Chennai for UG and PG degrees, with support for visas, FRRO registration, and housing.",
      icon: "flask" as const,
      audience: ["students"] as ProgramAudience[],
      route: "From the World → MAA Chennai",
      duration: "Full degree",
      class: "UG / PG",
      href: "#immigration", // TODO: admissions page
    },
  ],
};

export type JourneyStep = { id: string; title: string; description: string };

export const journeyTracks = [
  {
    id: "itp",
    label: "International Transfer Program (ITP)",
    short: "ITP",
    steps: [
      {
        id: "1",
        title: "Choose your pathway",
        description: "Pick a partner university and the program you will transfer into.",
      },
      {
        id: "2",
        title: "Study at VIT Chennai",
        description: "Complete the first part of your degree on a curriculum mapped to the partner.",
      },
      {
        id: "3",
        title: "Meet transfer criteria",
        description: "Keep up your CGPA and clear the English test the partner requires.",
      },
      {
        id: "4",
        title: "Apply to the partner",
        description: "IR helps you put together transcripts, credit mapping, and the application.",
      },
      {
        id: "5",
        title: "Offer, visa & travel",
        description: "Accept your offer, arrange funding proof, get your student visa, and fly out.",
      },
      {
        id: "6",
        title: "Transfer & graduate",
        description: "Finish your degree at the partner university and graduate abroad.",
      },
    ] as JourneyStep[],
  },
  {
    id: "sap",
    label: "Semester Abroad Program (SAP)",
    short: "SAP",
    steps: [
      {
        id: "1",
        title: "Pick a partner & semester",
        description: "Browse partner universities and choose the semester that fits your plan.",
      },
      {
        id: "2",
        title: "Check eligibility & map courses",
        description: "Confirm CGPA and language needs; map partner courses to VIT credits.",
      },
      {
        id: "3",
        title: "Apply & get nominated",
        description: "Submit your application; IR nominates you to the partner university.",
      },
      {
        id: "4",
        title: "Acceptance letter",
        description: "The partner confirms your place and sends your acceptance package.",
      },
      {
        id: "5",
        title: "Visa & pre-departure",
        description: "Visa, insurance, housing, and an IR pre-departure briefing.",
      },
      {
        id: "6",
        title: "Study, return & transfer credits",
        description: "Spend the semester abroad, come home, and bring your credits back.",
      },
    ] as JourneyStep[],
  },
];

export const journeyContent = {
  eyebrow: "Chapter 03 — Your journey",
  heading: ["From application", "to arrival."],
  tracks: journeyTracks,
};

export const storiesContent = {
  eyebrow: "Chapter 05 — Voices from abroad",
  heading: ["Stories that started", "right here."],
  items: [
    {
      id: "s1",
      name: "Sample Student — Ananya R.",
      branchYear: "CSE · 3rd Year (Placeholder)",
      destination: "TU Munich",
      country: "Germany",
      flag: "🇩🇪",
      quote:
        "PLACEHOLDER: The IR desk made nomination feel simple — I landed ready to learn.",
      photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c17226555e?w=640&h=800&fit=crop",
      href: "#stories", // TODO: story page
    },
    {
      id: "s2",
      name: "Sample Student — Rohan M.",
      branchYear: "Mechanical · 4th Year (Placeholder)",
      destination: "NUS",
      country: "Singapore",
      flag: "🇸🇬",
      quote:
        "PLACEHOLDER: From visa tips to buddy matching, every step had a human on the other end.",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=640&h=800&fit=crop",
      href: "#stories", // TODO: story page
    },
    {
      id: "s3",
      name: "Sample Student — Meera S.",
      branchYear: "ECE · 3rd Year (Placeholder)",
      destination: "University of Leeds",
      country: "UK",
      flag: "🇬🇧",
      quote:
        "PLACEHOLDER: Credit mapping was clear before I left — that confidence mattered.",
      photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=640&h=800&fit=crop",
      href: "#stories", // TODO: story page
    },
    {
      id: "s4",
      name: "Sample Student — Kabir T.",
      branchYear: "Biotech · PG (Placeholder)",
      destination: "University of Tokyo",
      country: "Japan",
      flag: "🇯🇵",
      quote:
        "PLACEHOLDER: A research summer that became a thesis chapter — and lifelong friends.",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=640&h=800&fit=crop",
      href: "#stories", // TODO: story page
    },
    {
      id: "s5",
      name: "Sample Student — Sara P.",
      branchYear: "Law · 2nd Year (Placeholder)",
      destination: "Sciences Po",
      country: "France",
      flag: "🇫🇷",
      quote:
        "PLACEHOLDER: Chennai to Paris felt huge until the IR orientation made it familiar.",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=640&h=800&fit=crop",
      href: "#stories", // TODO: story page
    },
  ],
};

export const eventsContent = {
  eyebrow: "Chapter 06 — What's happening",
  heading: ["Upcoming events", "and deadlines."],
  events: [
    {
      id: "e3",
      day: "02",
      month: "DEC",
      title: "PLACEHOLDER: Forthcoming Delegation Visit — EU Cluster",
      type: "Delegation Visit" as const,
      location: "IR Office · By invitation",
      href: "#contact", // TODO: event registration page
    },
    {
      id: "e1",
      day: "12",
      month: "NOV",
      title: "PLACEHOLDER: SAP & ITP Info Session",
      type: "Info Session" as const,
      location: "AB1 Seminar Hall · Hybrid",
      href: "#contact", // TODO: event registration page
    },
    {
      id: "e2",
      day: "18",
      month: "NOV",
      title: "PLACEHOLDER: Visa Documentation Workshop",
      type: "Workshop" as const,
      location: "Online (Zoom)",
      href: "#contact", // TODO: event registration page
    },
    {
      id: "e4",
      day: "09",
      month: "DEC",
      title: "PLACEHOLDER: Research Internship Webinar",
      type: "Webinar" as const,
      location: "Online",
      href: "#contact", // TODO: event registration page
    },
  ],
  deadline: {
    // PLACEHOLDER — set a real ISO deadline
    label: "International admissions deadline",
    program: "PLACEHOLDER: International Admissions 2027",
    // ~45 days from a fixed-ish future so countdown works in demos
    iso: "2027-01-15T23:59:59+05:30",
    href: "#contact", // TODO: application page
  },
  // Events held so far in 2026, from the IR office list (26 Nov 2026), newest first.
  // Photos to follow: put each in /public/events/ and set `imageUrl: "/events/<file>.jpg"`.
  // Until then the card shows a typographic tile instead of a photo.
  pastEvents: [
    {
      id: "p8",
      day: "9",
      month: "Oct",
      date: "9 October 2026",
      title: "9th International Higher Education Fair",
      organiser: "IR Office",
    },
    {
      id: "p7",
      day: "21",
      month: "Sep",
      date: "21 September 2026",
      title: "International Students Get-Together",
      organiser: "IR Office",
    },
    {
      id: "p6",
      day: "3–4",
      month: "Sep",
      date: "3–4 September 2026",
      title: "TechnoVIT",
      organiser: "IR Office",
      guest:
        "Mr. Aleksandr Fomin, Consulate General of the Russian Federation in Chennai",
    },
    {
      id: "p5",
      day: "19–20",
      month: "Aug",
      date: "19–20 August 2026",
      title: "Japanese Film Festival",
      organiser: "IR Office / VSMART",
      guest:
        "Ms. Furuichi Reiko, Researcher and Adviser for Culture and Information, Consulate-General of Japan in Chennai",
    },
    {
      id: "p4",
      day: "17",
      month: "Aug",
      date: "17 August 2026",
      title: "India Global Education Dialogues 2026",
      organiser: "IR Office",
    },
    {
      id: "p3",
      day: "15",
      month: "Aug",
      date: "15 August 2026",
      title: "Alumni Meet — International Career Expo",
      organiser: "IR Office",
    },
    {
      id: "p2",
      day: "7–8",
      month: "Aug",
      date: "7–8 August 2026",
      title: "Chennai AI Summit",
      organiser: "IR Office",
    },
    {
      id: "p1",
      day: "23–24",
      month: "Jul",
      date: "23–24 July 2026",
      title: "Korea Story Festival",
      organiser: "IR Office / KSIF",
    },
    {
      id: "p0",
      day: "19",
      month: "Feb",
      date: "19 February 2026",
      title: "Odyssey — A Culmination of Cultures",
      organiser: "IR Office",
      summary: "5 continents, 10 countries, 50 participants: one global stage of art.",
      imageUrl: "/events/odyssey-2026/odyssey-01.jpg",
      photos: [
        { src: "/events/odyssey-2026/odyssey-01.jpg", alt: "Odyssey performers and guests in a group photo on stage", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-02.jpg", alt: "The Odyssey title screen: A Culmination of Cultures", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-03.jpg", alt: "A host addresses the audience", w: 1067, h: 1600 },
        { src: "/events/odyssey-2026/odyssey-04.jpg", alt: "Masked dancers from Indonesia", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-05.jpg", alt: "Students from Tanzania performing a dance", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-06.jpg", alt: "A Japanese tea ceremony on stage", w: 1067, h: 1600 },
        { src: "/events/odyssey-2026/odyssey-07.jpg", alt: "A diabolo act in front of the Japanese flag", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-08.jpg", alt: "A dancer twirls during the French performance", w: 1067, h: 1600 },
        { src: "/events/odyssey-2026/odyssey-09.jpg", alt: "The French performance group in front of the French flag", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-10.jpg", alt: "Hosts introduce the next act", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-11.jpg", alt: "A fan dancer in traditional dress", w: 1067, h: 1600 },
        { src: "/events/odyssey-2026/odyssey-12.jpg", alt: "Fan dancers in front of the Malaysian flag", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-13.jpg", alt: "A group dance in traditional costume", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-14.jpg", alt: "Dancers in front of the Sri Lankan flag", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-15.jpg", alt: "A classical dancer mid-leap", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-16.jpg", alt: "A dancer in traditional costume with a fanned skirt", w: 1067, h: 1600 },
        { src: "/events/odyssey-2026/odyssey-17.jpg", alt: "A group of dancers in colourful traditional costume", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-18.jpg", alt: "Drummers in front of the Scottish flag", w: 1600, h: 1067 },
        { src: "/events/odyssey-2026/odyssey-19.jpg", alt: "The audience cheers", w: 1600, h: 1067 },
      ],
    },
  ] as {
    id: string;
    day: string;
    month: string;
    date: string;
    title: string;
    organiser: string;
    guest?: string;
    summary?: string;
    imageUrl?: string;
    /** Gallery shown from the card; w/h are the file's pixel size. */
    photos?: { src: string; alt: string; w: number; h: number }[];
  }[],
  news: [
    {
      id: "n1",
      date: "28 Oct 2026",
      title: "PLACEHOLDER: New MoU signed with a Nordic partner university",
      href: "#events", // TODO: news article page
    },
    {
      id: "n2",
      date: "21 Oct 2026",
      title: "PLACEHOLDER: Outbound cohort orientation photos are up",
      href: "#events", // TODO: news article page
    },
    {
      id: "n3",
      date: "14 Oct 2026",
      title: "PLACEHOLDER: Scholarship tips for summer schools published",
      href: "#events", // TODO: news article page
    },
  ],
};

export const faqContent = {
  eyebrow: "Questions",
  heading: ["Frequently asked", "questions."],
  items: [
    {
      id: "q1",
      question: "PLACEHOLDER: Who is eligible for the Semester Abroad Program (SAP)?",
      answer:
        "PLACEHOLDER: Typically UG/PG students meeting CGPA, credit, and department criteria. Exact cutoffs vary by partner and cycle.",
    },
    {
      id: "q2",
      question: "PLACEHOLDER: What CGPA do I need?",
      answer:
        "PLACEHOLDER: Many partners ask for a minimum CGPA (often around 7.0/10). Check the active call sheet for the cycle you are applying to.",
    },
    {
      id: "q3",
      question: "PLACEHOLDER: Are there scholarships or fee waivers?",
      answer:
        "PLACEHOLDER: Some partners offer tuition waivers; travel scholarships may open seasonally. IR circulates calls when available.",
    },
    {
      id: "q4",
      question: "PLACEHOLDER: How does credit transfer work?",
      answer:
        "PLACEHOLDER: Courses are pre-mapped with your school. Keep syllabi and transcripts for post-return credit approval.",
    },
    {
      id: "q5",
      question: "PLACEHOLDER: How long does the visa process take?",
      answer:
        "PLACEHOLDER: Timelines depend on the destination (often 2–8 weeks). Start immediately after your offer letter.",
    },
    {
      id: "q6",
      question: "PLACEHOLDER: Can faculty apply for short visits?",
      answer:
        "PLACEHOLDER: Yes — faculty exchange and workshop visits run on separate calls. Contact IR with your host invitation.",
    },
    {
      id: "q7",
      question: "Who do I contact for inbound admissions?",
      answer:
        "Email chennai.globaladmissions@vit.ac.in or call +91 44 3993 1686. The Office of International Relations (Admin Block, 2nd Floor) handles applications, housing, and immigration formalities.",
    },
    {
      id: "q9",
      question: "Which registrations must I complete after arriving in India?",
      answer:
        "Form-III (Form C) within 24 hours of arrival, filed by your accommodation provider; Form-II (Form S) within 14 days, filed by the University; and FRRO registration on the e-FRRO portal within 14 days. PhD and research scholars also need Form G. OCI/PIO cardholders are exempt from FRRO registration but are still reported in Form-II.",
    },
    {
      id: "q10",
      question: "Can I study at VIT Chennai on a tourist visa?",
      answer:
        "No. You need a valid passport with at least 6 months of validity and a student visa (S1–S5, depending on your programme), or an OCI/PIO card where applicable. A student visa allows study only, not other activities.",
    },
    {
      id: "q11",
      question: "What should I do before travelling away from my registered address?",
      answer:
        "Inform IR before you travel. An absence of more than 24 hours may require your Form-III to be exited and re-entered on return. Report any change of address to IR immediately, and start visa or registration renewals at least one month before they expire.",
    },
    {
      id: "q8",
      question: "PLACEHOLDER: What if my preferred partner has no seats?",
      answer:
        "PLACEHOLDER: Rank multiple preferences on your application. IR may offer alternates from the same region or cycle.",
    },
  ],
};
