import type { Metadata } from "next";

import {
  CaseStudyPage,
  type CaseStudyContent,
} from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "Learn AI EdTech Product Design | Denesh S",
  description:
    "Case study: end-to-end product design for an AI-powered learning platform.",
};

const content: CaseStudyContent = {
  title: "Learn AI EdTech Product Design",
  role: "Independent Project",
  note: "An independent product design project, not built or commissioned by an employer.",
  problem: [
    "Professionals who want to upskill in AI face information overload, high course costs, no personalization, and low completion rates on the platforms already available to them.",
  ],
  personasIntro:
    "Designed around working professionals trying to fit real AI upskilling into an already full schedule.",
  personas: [
    {
      icon: "User",
      title: "Riddhima Sharma",
      description:
        "Program Manager, Mumbai. Wants to build practical AI skills without wading through generic, one-size-fits-all courses.",
    },
  ],
  solution: [
    "A 3-phase product roadmap moving from a lean, personalized MVP to a full career-outcomes platform.",
  ],
  features: [
    {
      icon: "Route",
      title: "Phase 1: Personalized Learning Path (MVP)",
      description:
        "An AI-generated, personalized learning path with adaptive checkpoints that adjust to how each learner is actually progressing.",
    },
    {
      icon: "BookOpen",
      title: "Phase 2: Micro-Courses & Certification",
      description:
        "In-platform micro-courses, an AI interview simulation to practice real scenarios, and certifications learners can show for their progress.",
    },
    {
      icon: "Briefcase",
      title: "Phase 3: Cohorts & Placement Support",
      description:
        "Structured cohorts with placement support for top performers, turning individual learning into a career outcome.",
    },
  ],
  metrics: {
    northStar: "% of users completing 1 full personalized path per month",
    groups: [
      {
        label: "L0: Input Metrics",
        items: ["Daily active users (DAU)", "Onboarding completion rate"],
      },
      {
        label: "L1: Output Metrics",
        items: ["AI assistant usage rate", "Churn rate"],
      },
    ],
    note: "Proposed metrics for this concept, not measured results.",
  },
  myRole: [
    "Defined the target persona and core problem through independent research.",
    "Designed the 3-phase product and GTM roadmap, from MVP to placement outcomes.",
    "Defined the North Star metric and supporting metric tree.",
  ],
  conclusion:
    "This project is end-to-end product thinking practiced on a real, unmet need: sizing the problem, phasing the roadmap so the MVP could ship lean, and defining what success would actually look like before writing a single spec.",
};

export default function LearnAiPage() {
  return <CaseStudyPage content={content} />;
}
