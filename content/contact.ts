import { COMPANY } from "./company";

export const CONTACT_CHANNELS = [
  {
    number: "01",
    title: "Production & Business",
    description: "Feature films, commercials, CGI, AR/VR, and VFX supervision bids.",
    email: COMPANY.contacts.production.email,
    phoneDisplay: COMPANY.contacts.production.phoneDisplay,
    phoneRaw: COMPANY.contacts.production.phoneRaw,
  },
  {
    number: "02",
    title: "DigiBricks VFX Academy",
    description: "Course information, mentorship tracks, and training enquiries in Kochi.",
    phoneDisplay: COMPANY.contacts.academy.phoneDisplay,
    phoneRaw: COMPANY.contacts.academy.phoneRaw,
    note: "Call directly or choose 'DigiBricks VFX Academy Enquiry' in the form.",
  },
  {
    number: "03",
    title: "Careers & Recruitment",
    description: "Artist portfolios, compositing, CG, and production roles in Kochi.",
    email: COMPANY.contacts.careers.email,
    phoneDisplay: COMPANY.contacts.careers.phoneDisplay,
    phoneRaw: COMPANY.contacts.careers.phoneRaw,
  },
] as const;
