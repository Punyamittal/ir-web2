import type { Partner } from "./partners";

/**
 * International Transfer Programme (ITP) partner universities.
 * Source: https://vit.ac.in/internationalrelations/itp (page "Last Updated: June 2025").
 * Programs and structures are as listed there. The page gives no city or coordinates, so
 * city / lat / lng are the main campus of each university. Websites are only set where the
 * page gave a working link.
 */

type ItpSeed = Omit<Partner, "types" | "since">;

const US = { country: "United States", countryCode: "US", continent: "Americas" };
const SE = { country: "Sweden", countryCode: "SE", continent: "Europe" };
const BE = { country: "Belgium", countryCode: "BE", continent: "Europe" };
const FR = { country: "France", countryCode: "FR", continent: "Europe" };
const NZ = { country: "New Zealand", countryCode: "NZ", continent: "Oceania" };
const AU = { country: "Australia", countryCode: "AU", continent: "Oceania" };
const GB = { country: "United Kingdom", countryCode: "GB", continent: "Europe" };
const SG = { country: "Singapore", countryCode: "SG", continent: "Asia" };

const seeds: ItpSeed[] = [
  // ——— United States ———
  {
    id: "itp-gwu", name: "George Washington University", shortName: "GWU", ...US,
    city: "Washington, D.C.", lat: 38.8997, lng: -77.0486,
    website: "https://vit.ac.in/george-washington-university",
  },
  {
    id: "itp-niu", name: "Northern Illinois University", shortName: "NIU", ...US,
    city: "DeKalb", lat: 41.9339, lng: -88.772, website: "https://www.niu.edu/index.shtml",
    itp: [{ program: "Mechanical, Computer Science, Electronics & Communication, Electrical Engineering", structure: "1+1" }],
  },
  {
    id: "itp-umkc", name: "University of Missouri–Kansas City", shortName: "UMKC", ...US,
    city: "Kansas City", lat: 39.0335, lng: -94.576, website: "https://www.umkc.edu/",
    itp: [
      { program: "Computer Science (M.Tech Integrated)", structure: "3+2" },
      { program: "B.Tech", structure: "2+2" },
    ],
  },
  {
    id: "itp-umd", name: "University of Michigan–Dearborn", shortName: "UM-Dearborn", ...US,
    city: "Dearborn", lat: 42.3172, lng: -83.231, website: "https://umdearborn.edu/",
    itp: [{ program: "MBA", structure: "1+1" }],
  },
  {
    id: "itp-miami", name: "University of Miami", shortName: "Miami", ...US,
    city: "Coral Gables", lat: 25.7215, lng: -80.2793, website: "https://welcome.miami.edu/",
    itp: [{ program: "MBA", structure: "1+1" }],
  },
  {
    id: "itp-uic", name: "University of Illinois Chicago", shortName: "UIC", ...US,
    city: "Chicago", lat: 41.8708, lng: -87.6505, website: "https://www.uic.edu/",
    itp: [{ program: "Biomedical Engineering", structure: "3+1 / 3+1+1" }],
  },
  {
    id: "itp-gmu", name: "George Mason University", shortName: "GMU", ...US,
    city: "Fairfax", lat: 38.8316, lng: -77.3121, website: "https://www.gmu.edu/",
    itp: [{ program: "Computer Science", structure: "2+2 / 1+1" }],
  },
  {
    id: "itp-ucm", name: "University of Central Missouri", shortName: "UCM", ...US,
    city: "Warrensburg", lat: 38.7579, lng: -93.736,
    itp: [{ program: "Masters in Computer Science & Engineering", structure: "1+1" }],
  },
  {
    id: "itp-asu", name: "Arizona State University", shortName: "ASU", ...US,
    city: "Tempe", lat: 33.4242, lng: -111.9281,
    itp: [{ program: "M.Tech Smart Mobility", structure: "1+1" }],
  },
  {
    id: "itp-clayton", name: "Clayton State University", shortName: "Clayton State", ...US,
    city: "Morrow", lat: 33.596, lng: -84.333,
    itp: [{ program: "Computer Science", structure: "2+2 / 3+1" }],
  },
  {
    id: "itp-evansville", name: "University of Evansville", shortName: "Evansville", ...US,
    city: "Evansville", lat: 37.9716, lng: -87.532, website: "https://www.evansville.edu/",
    itp: [{ program: "Mechanical, Civil, EEE, Electronics & Instrumentation, ECE", structure: "2+2" }],
  },
  {
    id: "itp-rit", name: "Rochester Institute of Technology", shortName: "RIT", ...US,
    city: "Rochester, NY", lat: 43.0848, lng: -77.6744, website: "https://www.rit.edu",
    itp: [
      { program: "B.S. & M.S. Electrical / Microelectronic Engineering, B.S. Computer & IT", structure: "2+2" },
      { program: "B.Tech (all disciplines)", structure: "4+1" },
    ],
  },
  {
    id: "itp-binghamton", name: "State University of New York, Binghamton", shortName: "SUNY Binghamton", ...US,
    city: "Binghamton", lat: 42.0893, lng: -75.9697, website: "https://www.binghamton.edu",
    itp: [
      { program: "Mechanical, CSE, ECE, EEE, Biomedical", structure: "2+2 / 3.5+1.5" },
      { program: "BBA", structure: "2+2" },
    ],
  },
  {
    id: "itp-oakland", name: "Oakland University", shortName: "Oakland", ...US,
    city: "Rochester, MI", lat: 42.671, lng: -83.215,
    itp: [{ program: "B.Tech", structure: "3.5+0.5+1" }],
  },
  {
    id: "itp-jhu", name: "Johns Hopkins University", shortName: "JHU", ...US,
    city: "Baltimore", lat: 39.3299, lng: -76.6205,
    itp: [{ program: "B.Tech", structure: "4+1" }],
  },
  {
    id: "itp-columbia", name: "Columbia University", shortName: "Columbia", ...US,
    city: "New York", lat: 40.8075, lng: -73.9626,
    itp: [{ program: "B.Tech (Mech, EEE, ECE, CSE)", structure: "4+1" }],
  },

  // ——— Europe ———
  {
    id: "itp-kth", name: "KTH Royal Institute of Technology", shortName: "KTH", ...SE,
    city: "Stockholm", lat: 59.3498, lng: 18.0707, website: "https://www.kth.se/en",
    itp: [{ program: "Engineering", structure: "3+2" }],
  },
  {
    id: "itp-hv", name: "University West", shortName: "University West", ...SE,
    city: "Trollhättan", lat: 58.2836, lng: 12.29, website: "https://www.hv.se/en/",
    itp: [{ program: "Mechanical Engineering", structure: "2+2" }],
  },
  {
    id: "itp-kuleuven", name: "KU Leuven", shortName: "KU Leuven", ...BE,
    city: "Leuven", lat: 50.8779, lng: 4.7005, website: "https://www.kuleuven.be/",
    itp: [{ program: "Mechanical, Electronics Engineering", structure: "2+2" }],
  },
  {
    id: "itp-kedge", name: "KEDGE Business School", shortName: "KEDGE", ...FR,
    city: "Marseille", lat: 43.231, lng: 5.436,
    itp: [
      { program: "MBA", structure: "1+1" },
      { program: "BBA", structure: "2+2" },
    ],
  },

  // ——— New Zealand ———
  {
    id: "itp-massey", name: "Massey University", shortName: "Massey", ...NZ,
    city: "Palmerston North", lat: -40.3847, lng: 175.6176, website: "https://www.massey.ac.nz/",
    itp: [{
      program: "M.Tech CAD/CAM, Control & Automation, Embedded Systems, IoT & Sensor Systems, Manufacturing, Mechatronics, VLSI Design",
      structure: "1+1",
    }],
  },

  // ——— Australia ———
  {
    id: "itp-uow", name: "University of Wollongong", shortName: "UOW", ...AU,
    city: "Wollongong", lat: -34.4054, lng: 150.8784, website: "https://www.uow.edu.au/",
    itp: [{
      program: "Computer Science, Civil, Electronics & Computer, Mechatronics & Automation, ECE (incl. Biomedical)",
      structure: "2+2",
    }],
  },
  {
    id: "itp-anu", name: "Australian National University", shortName: "ANU", ...AU,
    city: "Canberra", lat: -35.2777, lng: 149.1185, website: "https://www.anu.edu.au",
    itp: [{ program: "Advanced Computing (Hons), Biomedical Systems Engg. (Hons), Software Engg. (Hons)", structure: "2+2" }],
  },
  {
    id: "itp-uts", name: "University of Technology Sydney", shortName: "UTS", ...AU,
    city: "Sydney", lat: -33.8832, lng: 151.2005,
    itp: [{ program: "Civil, Information Technology, CSE, Mechanical", structure: "2+2" }],
  },
  {
    id: "itp-adelaide", name: "University of Adelaide", shortName: "Adelaide", ...AU,
    city: "Adelaide", lat: -34.9205, lng: 138.6045,
    itp: [{
      program: "Chemical, EEE, Civil, Mechanical (Core / Manufacturing / Automotive), Biotechnology",
      structure: "2+2",
    }],
  },
  {
    id: "itp-unsw", name: "University of New South Wales", shortName: "UNSW", ...AU,
    city: "Sydney", lat: -33.9173, lng: 151.231, website: "https://www.unsw.edu.au/",
    itp: [{ program: "Mechanical, Civil, CSE, EEE", structure: "2+2" }],
  },
  {
    id: "itp-curtin", name: "Curtin University", shortName: "Curtin", ...AU,
    city: "Perth", lat: -32.0062, lng: 115.8944,
    itp: [{ program: "ECE, CSE, Mechanical", structure: "2+2" }],
  },
  {
    id: "itp-deakin", name: "Deakin University", shortName: "Deakin", ...AU,
    city: "Melbourne", lat: -37.8474, lng: 145.115, website: "https://www.deakin.edu.au/",
    itp: [{ program: "Electrical & Electronics (Hons), Software (Hons), Mechanical (Hons)", structure: "2+2" }],
  },
  {
    id: "itp-monash", name: "Monash University", shortName: "Monash", ...AU,
    city: "Melbourne", lat: -37.9105, lng: 145.1362,
    itp: [{ program: "B.Tech CSE & IT", structure: "2+2" }],
  },

  // ——— United Kingdom ———
  {
    id: "itp-cranfield", name: "Cranfield University", shortName: "Cranfield", ...GB,
    city: "Cranfield", lat: 52.074, lng: -0.629,
    itp: [
      { program: "B.Tech (all disciplines)", structure: "3.5+1.5" },
      { program: "M.Tech", structure: "1+1" },
    ],
  },
  {
    id: "itp-liverpool", name: "University of Liverpool", shortName: "Liverpool", ...GB,
    city: "Liverpool", lat: 53.406, lng: -2.966, website: "https://www.liverpool.ac.uk/",
    itp: [
      { program: "CSE, Biotechnology", structure: "2+2" },
      { program: "Architecture", structure: "1+1 / 5+2" },
    ],
  },
  {
    id: "itp-edinburgh", name: "University of Edinburgh", shortName: "Edinburgh", ...GB,
    city: "Edinburgh", lat: 55.9445, lng: -3.1892, website: "https://www.ed.ac.uk/",
    itp: [{ program: "Mechanical, Civil, EEE, Chemical", structure: "2+2" }],
  },
  {
    id: "itp-strathclyde", name: "University of Strathclyde", shortName: "Strathclyde", ...GB,
    city: "Glasgow", lat: 55.8621, lng: -4.2424,
    itp: [{ program: "Chemical, Civil, Civil & Environmental, EEE, Mechanical", structure: "2+2 / 4+1" }],
  },
  {
    id: "itp-city", name: "City University of London", shortName: "City London", ...GB,
    city: "London", lat: 51.5279, lng: -0.1025, website: "https://www.city.ac.uk/",
    itp: [{ program: "Mechanical Engineering", structure: "2+2" }],
  },
  {
    id: "itp-plymouth", name: "University of Plymouth", shortName: "Plymouth", ...GB,
    city: "Plymouth", lat: 50.3755, lng: -4.1397, website: "https://www.plymouth.ac.uk/",
    itp: [{ program: "Mechanical, ECE, EEE" }],
  },
  {
    id: "itp-qmul", name: "Queen Mary University of London", shortName: "QMUL", ...GB,
    city: "London", lat: 51.5246, lng: -0.0402, website: "https://www.qmul.ac.uk",
    itp: [{ program: "B.Tech CSE", structure: "2+2" }],
  },
  {
    id: "itp-sussex", name: "University of Sussex", shortName: "Sussex", ...GB,
    city: "Brighton", lat: 50.867, lng: -0.0877,
    itp: [{ program: "M.Sc Biotechnology", structure: "1+1" }],
  },
  {
    id: "itp-cardiff", name: "Cardiff University", shortName: "Cardiff", ...GB,
    city: "Cardiff", lat: 51.4866, lng: -3.1789,
    itp: [{ program: "M.Sc Data Science", structure: "1+1" }],
  },

  // ——— Singapore ———
  {
    id: "itp-nus", name: "National University of Singapore", shortName: "NUS", ...SG,
    city: "Singapore", lat: 1.2966, lng: 103.7764,
    itp: [{ program: "Mechanical, Civil, Chemical", structure: "3+1+1" }],
  },
  {
    id: "itp-jcu", name: "James Cook University Singapore", shortName: "JCU Singapore", ...SG,
    city: "Singapore", lat: 1.3159, lng: 103.8765,
    itp: [{ program: "MBA", structure: "1+1" }],
  },
  {
    id: "itp-smu", name: "Singapore Management University", shortName: "SMU", ...SG,
    city: "Singapore", lat: 1.2963, lng: 103.8502,
    itp: [{ program: "BBA + Masters in Management", structure: "3+1" }],
  },
  {
    id: "itp-ntu", name: "Nanyang Technological University", shortName: "NTU", ...SG,
    city: "Singapore", lat: 1.3483, lng: 103.6831,
    itp: [{ program: "B.Tech (all disciplines)", structure: "4+1" }],
  },
];

export const itpPartners: Partner[] = seeds.map((s) => ({ ...s, types: ["ITP"] }));
