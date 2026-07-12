// All content below is sourced directly from Vishal M's resume.
// Edit this file to update the site — components read from here.

export const profile = {
  name: "Vishal M",
  title: "Chemical Engineering Undergraduate",
  tagline: "Mechanical Operations · Process Heat Transfer · Sustainable Process Design",
  objective:
    "Seeking a core / allied chemical engineering role to apply sound technical fundamentals to real industrial problems — from thermal systems to emissions control.",
  phone: "+91 6383409863",
  email: "vishalmvishal20@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishal-m-vishal-m-8b18332a3",
  location: "Gobi, Erode, Tamil Nadu, India",
  languages: ["English", "Tamil", "Telugu"],
  resumeFile: "/Vishal_M_Resume.pdf",
  // Drop your photo in /public and update this path (e.g. "/vishal-photo.jpg").
  // Leave as null to show the placeholder badge until a photo is added.
  photoFile: "/vishal-photo.jpg",
};

// Get a free access key at https://web3forms.com (just enter your email — no
// account required) and paste it below, or set VITE_WEB3FORMS_ACCESS_KEY in a
// .env file / your Vercel project's Environment Variables instead.
export const web3formsAccessKey =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY_HERE";

export const education = [
  {
    id: "btech",
    degree: "B.Tech, Chemical Engineering",
    institution: "Nandha Engineering College (Autonomous), Erode",
    period: "2023 – 2027",
    detail: "CGPA 7.74 (up to VII semester)",
    status: "in-progress",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Government Higher Secondary School, Vellankovil",
    period: "2023",
    detail: "60.5%",
    status: "complete",
  },
  {
    id: "sslc",
    degree: "SSLC",
    institution: "Government Higher Secondary School, Vellankovil",
    period: "2020",
    detail: "Pass",
    status: "complete",
  },
];

export const focusAreas = [
  {
    id: "mech-ops",
    title: "Mechanical Operations",
    description:
      "Core area of interest within chemical engineering — particle technology, size reduction, and solid-fluid handling systems that underpin plant unit operations.",
  },
  {
    id: "heat-transfer",
    title: "Process Heat Transfer",
    description:
      "Focused interest in thermal systems design — the mechanisms of conduction, convection, and radiation as applied to industrial heat exchange equipment.",
  },
  {
    id: "hydrogen-energy",
    title: "Hydrogen Energy Systems",
    description:
      "Completed an NPTEL certification covering the production, storage, transportation, and safety of hydrogen as an emerging energy carrier.",
  },
  {
    id: "emissions-control",
    title: "Emissions & Sustainability Engineering",
    description:
      "Applied through an award-winning project on scrubbing CO₂ emissions from vehicles — translating environmental engineering theory into a working concept.",
  },
];

export const featuredProject = {
  title: "Smart Aqua Silencer",
  subtitle: "For Controlling CO₂ Emissions from Vehicles",
  problem:
    "Vehicle exhaust systems release CO₂ and particulate matter with little on-board treatment before reaching the atmosphere, contributing directly to urban air pollution.",
  approach:
    "Designed a silencer-integrated aqua scrubbing concept that routes exhaust gas through a water-based contact stage before release — using gas-liquid contact principles from mass transfer and absorption to capture CO₂ at the point of emission, rather than after it disperses.",
  contribution:
    "Vishal developed and presented the engineering concept as part of a student team, framing the problem in process-engineering terms and defending the design at three separate technical forums.",
  recognitions: [
    {
      label: "2nd Prize — National Level Hackathon",
      venue: "\u201cChemeHack 2K24,\u201d Coimbatore Institute of Technology, Coimbatore",
      date: "30.08.2024",
    },
    {
      label: "2nd Prize — Nandha's Innovation Day '23",
      venue: "Nandha Engineering College, Erode",
      date: "30.08.2024",
    },
    {
      label: "Presented — IIChE Chemathon (24-hour hackathon)",
      venue: "Kongu Engineering College, Erode",
      date: "01.03.2025",
    },
  ],
};

export const fieldExposure = [
  {
    id: "inplant",
    type: "In-Plant Training",
    org: "Tamil Nadu Co-operative Milk Producers' Federation Limited",
    location: "Chithode",
    duration: "14 days · 23.06.2025 – 05.07.2025",
    detail:
      "Hands-on exposure to dairy process operations, equipment layout, and plant-scale utility systems.",
  },
  {
    id: "visit-bannari",
    type: "Industrial Visit",
    org: "Bannari Amman Spinning Mills Pvt. Limited",
    location: "SIPCOT, Perundurai",
    duration: "13.10.2025",
    detail: "Field study of textile manufacturing processes and mechanical operations at plant scale.",
  },
  {
    id: "visit-milkymist",
    type: "Industrial Visit",
    org: "Milky Mist Food Ltd.",
    location: "Perundurai",
    duration: "09.01.2026",
    detail: "Observed food processing operations, quality workflows, and process hygiene practices.",
  },
];

export const certifications = [
  {
    id: "nptel-hydrogen",
    name: "Hydrogen Energy: Production, Storage, Transportation, and Safety",
    org: "NPTEL",
    period: "July – October 2025",
  },
];

export const roles = [
  {
    id: "iiche-member",
    role: "Active Member",
    org: "Indian Institute of Chemical Engineers (IIChE)",
  },
  {
    id: "iiche-exec",
    role: "Executive Member",
    org: "IIChE — NEC Students' Chapter",
  },
];

export const journey = [
  {
    id: "education",
    label: "Education",
    detail: "B.Tech Chemical Engineering, building fundamentals in thermodynamics, heat & mass transfer.",
  },
  {
    id: "focus",
    label: "Focus Areas",
    detail: "Mechanical operations, process heat transfer, and emerging energy systems.",
  },
  {
    id: "project",
    label: "Applied Project",
    detail: "Smart Aqua Silencer — a working answer to vehicle CO₂ emissions, twice awarded.",
  },
  {
    id: "field",
    label: "Field Exposure",
    detail: "In-plant training and industrial visits across dairy, textile, and food processing plants.",
  },
  {
    id: "future",
    label: "Next: Core Industry Role",
    detail: "Seeking a core / allied chemical engineering position to apply this foundation at scale.",
  },
];

export const stats = [
  { id: "prizes", value: "2", label: "Competition Prizes" },
  { id: "hackathons", value: "2", label: "Hackathons Presented" },
  { id: "visits", value: "3", label: "Plants Trained / Visited" },
  { id: "cert", value: "1", label: "NPTEL Certification" },
];
