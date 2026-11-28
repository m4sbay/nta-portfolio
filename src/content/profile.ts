import type { WritingBlock } from "../types/writing";

export type Education = {
  institution: string;
  program: string;
  field: string;
  status: string;
  period?: string;
  clinicalTraining?: string;
  description: string;
};

export type Experience = {
  employer: string;
  title: string;
  employmentType: string;
  location: string;
  duration: string;
};

export type Organization = {
  name: string;
  division: string;
  institution: string;
  status: string;
  period: string;
};

export type Skill = {
  id: "communication" | "assistance" | "sterilization" | "documentation" | "teamwork";
  label: string;
};

export type Profile = {
  name: string;
  profession: string;
  headline: string;
  description: string;
  location?: { name: string; flag?: string };
  about: WritingBlock[];
  education: Education[];
  experience: Experience;
  organization: Organization;
  skills: Skill[];
  links?: { email?: string };
};

export const profile: Profile = {
  name: "drg. Dwi Sinta Maharani",
  profession: "Dentist",
  headline: "A background in clinical dental training and chairside assistance.",
  description: "Dentist Professional Program graduate · Universitas Baiturrahmah",
  about: [
    {
      type: "paragraph",
      segments: [
        "I completed my professional dental education at Universitas ",
        { type: "mention", entity: "universitas-baiturrahmah" },
        ", with clinical training at ",
        { type: "mention", entity: "rsgmp-baiturrahmah" },
        " Baiturrahmah."
      ]
    },
    "Before qualifying as a dentist, I worked as a dental assistant, supporting patient communication, chairside assistance, instrument sterilization, clinical documentation, and teamwork.",
    "In 2022, during university, I also contributed to the Strategic Studies and Action Division (Kastrad) of the Student Executive Board (BEM)."
  ],
  education: [
    {
      institution: "Universitas Baiturrahmah",
      program: "Dentist Professional Program",
      field: "Dentistry",
      status: "Completed",
      clinicalTraining: "RSGMP Baiturrahmah",
      description: "Completed professional dental education, including clinical training at RSGMP Baiturrahmah."
    },
    {
      institution: "Universitas Baiturrahmah",
      program: "Bachelor of Dentistry",
      field: "Dentistry",
      status: "Completed",
      period: "Started 2021",
      description: "Completed undergraduate education in Dentistry, including academic and preclinical training in fundamental dental sciences, oral health, and patient care."
    }
  ],
  experience: {
    employer: "Family Dental Solution (Fadents)",
    title: "Dental Assistant",
    employmentType: "Part-time",
    duration: "May 2026 – Aug 2026 · 4 mos",
    location: "Padang, West Sumatra, Indonesia · On-site"
  },
  organization: {
    name: "Student Executive Board (BEM)",
    division: "Strategic Studies and Action Division (Kastrad)",
    institution: "Universitas Baiturrahmah",
    status: "Completed",
    period: "2022"
  },
  skills: [
    { id: "communication", label: "Patient Communication" },
    { id: "assistance", label: "Chairside Assistance" },
    { id: "sterilization", label: "Instrument Sterilization" },
    { id: "documentation", label: "Clinical Documentation" },
    { id: "teamwork", label: "Teamwork" }
  ]
};
