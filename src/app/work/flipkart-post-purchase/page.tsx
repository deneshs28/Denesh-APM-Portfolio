import type { Metadata } from "next";

import {
  CaseStudyPage,
  type CaseStudyContent,
} from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "Flipkart Post-Purchase Experience | Denesh S",
  description:
    "Case study: a research-driven, RICE-prioritized redesign of the post-purchase experience for high-value electronics orders.",
};

const content: CaseStudyContent = {
  title: "Flipkart Post-Purchase Experience",
  role: "Independent Project",
  note: "An independent research and design project, not commissioned or reviewed by Flipkart.",
  problem: [
    "Users feel real anxiety after ordering high-value electronics (₹10,000+) due to zero delivery transparency and reactive, after-the-fact support.",
    "Based on a 34-person survey and 5 user interviews: 89% of respondents were Gen Z or Millennial, 59% had previously received a damaged or incorrect item, and 62% said order tracking alone wasn't enough to feel confident about a delivery.",
  ],
  personasIntro:
    "Built around shoppers ordering high-value electronics, where the anxiety of \"did it arrive intact\" is highest.",
  personas: [
    {
      icon: "Smartphone",
      title: "High-Value Electronics Buyers",
      description:
        "Shoppers ordering ₹10,000+ electronics, who feel the most anxiety in the gap between dispatch and delivery, where tracking updates go quiet.",
    },
  ],
  solution: [
    "Three solution directions were evaluated using RICE scoring (Reach, Impact, Confidence, Effort). The selected direction scored 185, prioritized for closing the highest-anxiety gap: the silence between dispatch and delivery.",
    "The chosen solution combines an ML-verified packaging video sent via WhatsApp with a confirm/repack flow, automated damage scanning at the metro hub before final delivery, and mandatory open-box delivery for high-value orders.",
  ],
  features: [
    {
      icon: "Camera",
      title: "Packaging Verification Video",
      description:
        "An ML-verified video of the sealed package is sent via WhatsApp before it leaves the hub, with a simple confirm or request-repack flow.",
      details: [
        "Computer vision flags visible packaging damage before dispatch",
        "Customer can request a repack directly from WhatsApp, before the item ever reaches them",
      ],
    },
    {
      icon: "ScanLine",
      title: "Damage Scanning at Metro Hub",
      description:
        "Automated scanning catches in-transit damage at the metro hub, one checkpoint before the item reaches the customer's door.",
    },
    {
      icon: "DoorOpen",
      title: "Mandatory Open-Box Delivery",
      description:
        "Required for orders above ₹10,000, giving the customer the chance to reject a damaged item at the door instead of after the courier leaves.",
    },
  ],
  metrics: {
    northStar:
      "% of verified orders delivered without damage or a support ticket",
    groups: [
      {
        label: "L1",
        items: [
          "% of high-value orders with a packaging video sent",
          "Video confirmation rate (confirm vs. request-repack)",
        ],
      },
      {
        label: "L2",
        items: [
          "Damage-related support tickets per 1,000 high-value orders",
          "Return rate for high-value electronics",
        ],
      },
      {
        label: "Adoption",
        items: [
          "% of eligible orders opting into open-box delivery",
          "WhatsApp confirmation open rate",
        ],
      },
      {
        label: "Guardrail",
        items: [
          "Repack/redelivery turnaround time (should not regress)",
          "Customer satisfaction score (should not drop)",
        ],
      },
    ],
    note: "Proposed metrics for this concept, not measured results.",
  },
  myRole: [
    "Ran a 34-person survey and 5 user interviews to size the problem.",
    "Evaluated 3 solution directions using RICE scoring and selected the highest-scoring option.",
    "Defined the North Star metric and a full L1/L2/Adoption/Guardrail metric tree.",
  ],
  conclusion:
    "This project is an exercise in rigorous, data-driven prioritization: using RICE scoring and research to select a solution instead of jumping straight to a fix, then defining exactly how to know if it worked.",
};

export default function FlipkartPostPurchasePage() {
  return <CaseStudyPage content={content} />;
}
