import type { Metadata } from "next";

import {
  CaseStudyPage,
  type CaseStudyContent,
} from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "CX Automation Platform | Denesh S",
  description:
    "Case study: an AI voice-first CX automation platform built at DIOnce AI.",
};

const content: CaseStudyContent = {
  title: "CX Automation Platform",
  role: "Associate Product Manager, DIOnce AI",
  note: "Built as part of my role at DIOnce AI.",
  problem: [
    "Businesses handling high-volume customer calls can't scale trained human agents; call quality is inconsistent, slow, and expensive.",
    "For a mutual fund distributor, leads go cold and compliance disclaimers get skipped. For a hospital, patients wait on hold and can't get clinical questions answered.",
  ],
  personasIntro:
    "The platform serves two distinct personas, each with a different call direction and a different job to be done.",
  personas: [
    {
      icon: "PhoneOutgoing",
      title: "Outbound Lead Qualification",
      description:
        "A mutual fund distributor qualifying and nurturing outbound leads, where every disclaimer and disclosure has to be delivered correctly, every time.",
    },
    {
      icon: "PhoneIncoming",
      title: "Inbound Appointment Booking",
      description:
        "A hospital handling inbound calls for appointment booking, where patients need quick answers and a booked slot without waiting on hold.",
    },
  ],
  solution: [
    "An AI voice agent, supported by WhatsApp/SMS for confirmations, built on a persona-driven architecture: one core engine, telephony, STT/TTS, LLM, RAG, reused across use cases.",
    "Swapping only the Knowledge Base, SOP, and guardrail (GAAS) rules per persona means a new persona is a configuration exercise, not a rebuild.",
  ],
  flowDiagram: [
    { title: "Call Received" },
    { title: "Context Loaded", subtitle: "CRM / KB / SOP" },
    { title: "AI Responds" },
    { title: "GAAS Compliance Check" },
    { title: "Response Delivered", subtitle: "or Escalated" },
    { title: "Session Logged" },
  ],
  features: [
    {
      icon: "ShieldCheck",
      title: "Compliance Layer",
      description:
        "Automated call scoring against SOPs, with guardrails that intervene mid-conversation rather than after the fact.",
      details: [
        "Call scoring across 6 weighted QA dimensions",
        "10+ GAAS guardrail rules blocking non-compliant responses mid-conversation",
        "Block-and-Redirect: swaps a non-compliant response for a pre-approved compliant one",
        "Block-and-Regenerate: forces the LLM to regenerate the response under stricter constraints before delivery",
        "Human-in-the-loop change request workflow across 5 roles: Admin, Manager, TM Outreach, TM QA, TM SME",
      ],
    },
    {
      icon: "MessageSquare",
      title: "Copilot",
      description:
        "A real-time assistant for human agents during live calls, turning the AI's understanding of the conversation into actionable support.",
      details: [
        "Suggested answers and next-best-actions surfaced live",
        "Cross-sell opportunities and compliance warnings during the call",
        "Agent feedback loop that improves the knowledge base over time",
      ],
    },
    {
      icon: "Network",
      title: "One Engine, Two Personas",
      description:
        "The same telephony, STT/TTS, LLM, and RAG engine powers both personas; only the Knowledge Base, SOP, and GAAS rules change per persona.",
      details: [
        "A 9-section Knowledge Base per persona: Product/Service Catalog, Pricing & Fees, Eligibility & Documentation, Compliance Disclaimers, FAQs & Objection Handling, Escalation Triggers, Persona-Specific SOPs, Do-Not-Say Phrases, and Change Log",
        "Swapping these three inputs turns the same engine into a mutual fund outbound agent or a hospital inbound agent, with no new build required",
      ],
    },
  ],
  metrics: {
    northStar: "% of calls fully resolved by AI without human escalation",
    groups: [
      {
        label: "L0: Input Metrics",
        items: ["AI call confidence score", "GAAS guardrail trigger rate"],
      },
      {
        label: "L1: Output Metrics",
        items: [
          "Average call handling time",
          "Escalation rate",
          "KB gap closure rate",
        ],
      },
    ],
    note: "Defined ahead of launch to guide the build, not measured results, since this hasn't yet gone live with real customers.",
  },
  myRole: [
    "Designed the persona-driven architecture that lets one engine serve multiple use cases.",
    "Built the compliance layer and Copilot spec, from guardrail rules to the human-in-the-loop review workflow.",
    "Wrote PRDs and API contracts for engineering and data science.",
    "Ran cross-functional reviews with design, engineering, and DS from spec to launch readiness.",
  ],
  conclusion:
    "This project is a case study in systems thinking: one architecture, configured, not rebuilt, for very different customers, with compliance treated as a first-class design constraint rather than an afterthought. It reflects the kind of ownership I bring to AI products: spec to launch, with the guardrails built in from day one.",
};

export default function CxAutomationPage() {
  return <CaseStudyPage content={content} />;
}
