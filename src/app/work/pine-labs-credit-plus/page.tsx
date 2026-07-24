import type { Metadata } from "next";

import {
  CaseStudyPage,
  type CaseStudyContent,
} from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "Pine Labs Credit+ Teardown | Denesh S",
  description:
    "Case study: an independent fintech teardown mapping the Account Aggregator ecosystem behind Pine Labs Credit+.",
};

const content: CaseStudyContent = {
  title: "Pine Labs Credit+ Fintech Teardown",
  role: "Independent Project",
  note: "An independent teardown completed outside of any employer engagement, not commissioned or reviewed by Pine Labs.",
  problem: [
    "Lenders need a way to assess and monitor a user's credit lifecycle without building the backend data infrastructure themselves, and without asking users to hand over raw bank statements or credentials.",
  ],
  personasIntro:
    "Built around the lenders and NBFCs who plug into Credit+ instead of building consent-based data infrastructure themselves.",
  personas: [
    {
      icon: "Landmark",
      title: "Lenders / NBFCs",
      description:
        "Financial institutions needing to assess and monitor a user's credit lifecycle without building their own consent-based data infrastructure.",
    },
  ],
  solution: [
    "Mapped the full Account Aggregator ecosystem behind Credit+: the User, the FIU (Financial Information User), Setu's API layer, the AA (Account Aggregator), the FIP (Financial Information Provider), the Credit+ API, and the downstream Payment Network.",
    "Documented the 12-step consent-based data flow from initial credit application through ongoing lifecycle monitoring.",
  ],
  features: [
    {
      icon: "Network",
      title: "The Account Aggregator Ecosystem",
      description:
        "Mapped the multi-actor data-sharing ecosystem that makes consent-based credit assessment possible, without any single party ever holding raw credentials.",
      details: [
        "User: the borrower initiating a credit application",
        "FIU (Financial Information User): Credit+, requesting financial data",
        "Setu API: the technical layer connecting the FIU to the AA network",
        "AA (Account Aggregator): the consent broker between FIU and FIP",
        "FIP (Financial Information Provider): the banks holding the user's data",
        "Payment Network: the settlement rails once credit is disbursed",
      ],
    },
    {
      icon: "ShieldCheck",
      title: "The 12-Step Consent Flow",
      description:
        "Documented the full flow from credit application to ongoing lifecycle monitoring, step by step.",
      details: [
        "1. User applies for a credit line through Credit+",
        "2. Credit+, as the FIU, initiates a consent request via Setu's AA integration",
        "3. The Account Aggregator receives the request and notifies the user",
        "4. The user reviews and approves exactly what data is shared, and for how long",
        "5. The AA identifies the FIPs, the user's banks, linked to the accounts",
        "6. FIPs authenticate the consent artifact and prepare the financial data",
        "7. Data flows from the FIP to the AA in encrypted form, unreadable to the AA itself",
        "8. The AA forwards the encrypted data to Setu, which relays it to Credit+",
        "9. Credit+ decrypts and analyzes the data to generate a credit risk assessment",
        "10. Credit+ approves or declines the credit line and sets a limit",
        "11. Recurring consent renewals let Credit+ keep monitoring the account for ongoing risk",
        "12. Lifecycle events, repayments, defaults, limit changes, feed back into the lender's monitoring dashboard",
      ],
    },
  ],
  metrics: {
    northStar: "Credit Activation Rate",
    groups: [
      {
        label: "L0: Input Metrics",
        items: [
          "Cards approved but not activated",
          "Monthly active credit users",
        ],
      },
      {
        label: "L1: Output Metrics",
        items: [
          "On-time payment %",
          "Default rate",
          "Average spend per user",
        ],
      },
    ],
    note: "Proposed metrics for this concept, not measured results.",
  },
  myRole: [
    "Independently researched and mapped the full Account Aggregator ecosystem.",
    "Documented the 12-step consent-based data flow end to end.",
    "Defined a North Star and supporting metric tree for a lender using this system.",
  ],
  conclusion:
    "This teardown built a working understanding of multi-actor fintech data ecosystems and the regulatory consent flows that make them trustworthy, the kind of systems thinking that transfers directly to any product built on shared, permissioned data.",
};

export default function PineLabsCreditPlusPage() {
  return <CaseStudyPage content={content} />;
}
