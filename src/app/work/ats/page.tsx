import type { Metadata } from "next";

import {
  CaseStudyPage,
  type CaseStudyContent,
} from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "AI-Powered ATS | Denesh S",
  description:
    "Case study: an AI-powered Applicant Tracking System built at DIOnce AI.",
};

const content: CaseStudyContent = {
  title: "AI-Powered ATS",
  role: "Associate Product Manager, DIOnce AI",
  note: "Built as part of my role at DIOnce AI.",
  problem: [
    "Manual recruitment, LinkedIn search, spreadsheet tracking, informal calls with no record, leaves no single view of candidate status and no structured outreach.",
    "Recruiters lose track of where each candidate stands, and good candidates fall through the cracks simply because nothing forces a next step.",
  ],
  personasIntro:
    "The system is built around HR and recruiting teams, the Team Member role, who own a job requisition end to end.",
  personas: [
    {
      icon: "Users",
      title: "HR / Recruiting Teams",
      description:
        "Team Members managing job requisitions end to end: from intake through outreach, tracking, interview planning, and the final hire decision.",
    },
  ],
  solution: [
    "An end-to-end pipeline from JD upload through AI metadata extraction, candidate scraping, AI scoring, outreach, tracking, interview planning, to hire decision.",
    "Every stage of the requisition lifecycle lives in one system, so nothing depends on a recruiter's memory or a scattered spreadsheet.",
  ],
  flowDiagram: [
    { title: "JD Uploaded" },
    { title: "AI Metadata Extraction" },
    { title: "Candidate Scraping" },
    { title: "Business Rule Filtering" },
    { title: "AI Scoring", subtitle: "4 dimensions" },
    { title: "Outreach", subtitle: "Call / Email" },
    { title: "Interview Tracking" },
    { title: "Hire Decision" },
  ],
  features: [
    {
      icon: "Gauge",
      title: "AI Scoring",
      description:
        "Candidates are scored to surface the strongest fits without silently dropping good candidates who don't match a rigid template.",
      details: [
        "Scored 0-100 across 4 dimensions: skill match, experience fit, location match, career trajectory",
        "Near-fit detection so good candidates don't fall off the list due to a rigid experience floor",
      ],
    },
    {
      icon: "Lock",
      title: "Role-Based Workflows",
      description:
        "Access is scoped by role and enforced at the data layer, not just hidden in the UI.",
      details: [
        "Admin: configuration and read-only oversight",
        "Manager: own-team approvals, read-only elsewhere",
        "Team Member: full pipeline ownership",
        "Enforced via database-level row-level security (RLS), so even a direct query can't return data outside a role's scope, not just UI restrictions",
      ],
    },
    {
      icon: "ClipboardList",
      title: "The 9-Stage Pipeline",
      description:
        "One continuous pipeline from requisition to hire, so nothing depends on memory or a spreadsheet.",
      details: [
        "1. Requisition Creation",
        "2. JD Upload",
        "3. AI Metadata Extraction",
        "4. Candidate Scraping",
        "5. Business Rule Filtering",
        "6. AI Scoring",
        "7. Outreach",
        "8. Interview Tracking",
        "9. Hire Decision",
      ],
    },
  ],
  metrics: {
    northStar: "Time from JD upload to first candidate outreach",
    groups: [
      {
        label: "L0: Input Metrics",
        items: [
          "Candidate scoring accuracy (agreement rate with recruiter judgment)",
        ],
      },
      {
        label: "L1: Output Metrics",
        items: ["Interview-to-hire conversion rate", "Average time to hire"],
      },
    ],
    note: "Defined ahead of launch to guide the build, not measured results, since this hasn't yet gone live with real customers.",
  },
  myRole: [
    "Independently owned the product end to end.",
    "Defined the role-based workflows and the candidate scoring model.",
    "Wrote 100+ feature API contracts across 16 screens.",
  ],
  conclusion:
    "This project reflects independent, full-scope ownership: defining the scoring model, the access model, and the workflow end to end, then translating all of it into contracts engineering could build from directly. It's the same spec-to-launch ownership I bring to every product I touch.",
};

export default function AtsPage() {
  return <CaseStudyPage content={content} />;
}
