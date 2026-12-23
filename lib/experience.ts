export interface Experience {
  company: string;
  role: string;
  status?: "Working" | "Completed";
  location: string;
  startDate: string;
  endDate: string;
  tech: string[];
  highlights: string[];
  websiteUrl?: string;
  linkedinUrl?: string;
}

export const experiences: Experience[] = [
  {
    company: "Independent",
    role: "Software Engineer",
    status: "Working",
    location: "Remote",
    startDate: "2024-12",
    endDate: "",
    tech: ["Next.js", "TypeScript", "Kotlin", "PostgreSQL", "Applied AI"],
    highlights: [
      "Independent software engineer building full-stack web apps, applied AI features, and local-first tools for clients and my own products. Currently shipping LockedIn and exploring on-device AI with Aerion and Hikma."
    ],
    websiteUrl: "https://yumngauhar.fyi/",
    linkedinUrl: "https://www.linkedin.com/in/yumn-gauhar/",
  },
  {
    company: "OneAdvanced",
    role: "Software Engineer",
    location: "Bangalore/London (Remote)",
    startDate: "2024-01",
    endDate: "2024-11",
    tech: ["Java", "Spring Boot", "SQL", "Docker", "React", "AWS"],
    highlights: [
      "Integrated multiple internal product APIs within an enterprise PaaS platform, enabling cross-product communication.",
      "Implemented multi-factor authentication (MFA) and access control workflows, strengthening authentication security.",
      "Optimized complex SQL queries and introduced indexing strategies, reducing page load times and critical API response times by ~30%.",
      "Handled production on-call incidents, performed root cause analysis, and maintained 80%+ unit test coverage to ensure backend reliability."
    ],
    websiteUrl: "https://www.oneadvanced.com/",
    linkedinUrl: "https://uk.linkedin.com/company/one-advanced",
  },
  {
    company: "OneAdvanced",
    role: "Associate Software Engineer",
    location: "Bangalore/London (Remote)",
    startDate: "2022-07",
    endDate: "2024-01",
    tech: ["ASP.Net", "SQL Server", "Redis", "React", "AWS"],
    highlights: [
      "Contributed to Carenotes (Electronic Patient Record system) by developing and enhancing backend services.",
      "Led UI uplift initiatives using React, improving page load performance by 50%.",
      "Implemented Redis-based authentication and session management for improved scalability.",
      "Developed and enhanced RESTful APIs using ASP.Net WebAPI for seamless external integrations."
    ],
    websiteUrl: "https://www.oneadvanced.com/",
    linkedinUrl: "https://uk.linkedin.com/company/one-advanced",
  },
  {
    company: "OneAdvanced",
    role: "Trainee Engineer Intern",
    location: "Bangalore/London (Remote)",
    startDate: "2022-01",
    endDate: "2022-06",
    tech: ["ASP.Net", "C#", "SQL Server", "React", "AWS"],
    highlights: [],
    websiteUrl: "https://www.oneadvanced.com/",
    linkedinUrl: "https://uk.linkedin.com/company/one-advanced",
  },
  {
    company: "Hack For Change",
    role: "Software Developer Intern",
    location: "Hyderabad (Remote)",
    startDate: "2021-06",
    endDate: "2021-12",
    tech: ["Django", "Celery", "Google Calendar API", "Razorpay API", "Google Cloud"],
    highlights: [
      "Built an automated candidate screening workflow using Celery, reducing processing time by 70%.",
      "Designed an event management module integrated with Google Calendar API.",
      "Integrated Razorpay payment gateway for secure online transactions."
    ],
    websiteUrl: "https://www.hackforchange.co.in/",
    linkedinUrl: "https://www.linkedin.com/company/hack-for-change/",
  },
];
