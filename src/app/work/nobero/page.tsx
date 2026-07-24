import type { Metadata } from "next";

import {
  CaseStudyPage,
  type CaseStudyContent,
} from "@/components/case-study/case-study-page";

export const metadata: Metadata = {
  title: "Nobero E-commerce Teardown | Denesh S",
  description:
    "Case study: an independent hypothesis-led UX teardown of Nobero's D2C athleisure experience.",
};

const content: CaseStudyContent = {
  title: "Nobero E-commerce Teardown",
  role: "Independent Project, TMRW House of Brands",
  note: "An independent teardown completed outside of any employer engagement, not commissioned or reviewed by Nobero.",
  problem: [
    "Post-purchase anxiety and low engagement are common on D2C athleisure sites: shoppers aren't sure a product will fit or feel right, and most sites do little to re-engage them after checkout.",
  ],
  personasIntro:
    "Built around the everyday D2C shopper deciding whether an athleisure product is worth the risk of buying online.",
  personas: [
    {
      icon: "ShoppingBag",
      title: "D2C Athleisure Shoppers",
      description:
        "Online shoppers who hesitate on fit, fabric, and quality, and who rarely come back to leave a review or refer a friend without being asked.",
    },
  ],
  solution: [
    "A set of hypothesis-led improvements across the product page, checkout, and post-purchase flow, each backed by a primary or secondary research recommendation rather than a guess.",
  ],
  features: [
    {
      icon: "Eye",
      title: "Product Page Confidence",
      description:
        "Hypothesis: shoppers abandon product pages when they can't visually confirm fit, fabric, and quality without leaving the page.",
      details: [
        "Sticky product image on the PDP so visual context never scrolls out of view",
        "Texture-on-hover visualization to reduce fabric-quality uncertainty before purchase",
        "Always-visible review section instead of a collapsed tab, since social proof was the top-cited trust signal in comparable research",
      ],
    },
    {
      icon: "Zap",
      title: "Reducing Friction to Purchase",
      description:
        "Hypothesis: an extra click between wanting an item and checking out costs conversions.",
      details: ["A Buy Now button alongside Add to Cart, based on typical funnel drop-off patterns"],
    },
    {
      icon: "Repeat",
      title: "Closing the Post-Purchase Loop",
      description:
        "Hypothesis: the highest-intent moment to ask for a review or referral is right after a successful delivery.",
      details: [
        "Review requests surfaced directly from the My Orders page",
        "A referral program prompted post-delivery, when satisfaction is highest",
      ],
    },
    {
      icon: "Shirt",
      title: "Try Before You Buy",
      description:
        "Hypothesis: athleisure's biggest purchase barrier is fit and feel, not price.",
      details: [
        "Virtual try-on to reduce fit uncertainty",
        "A wishlist to capture intent from undecided visitors and re-engage them later",
      ],
    },
  ],
  metrics: {
    groups: [
      {
        label: "Metrics",
        items: [
          "Click-through rate (CTR)",
          "Scroll depth",
          "Conversion rate from PDP to cart",
          "Review submission rate",
        ],
      },
    ],
    note: "Proposed metrics for this concept, not measured results.",
  },
  myRole: [
    "Conducted a full UX teardown across the PDP, cart, and post-purchase flows.",
    "Proposed 8 hypothesis-led improvements, each backed by a research rationale.",
    "Defined the success metric for every recommendation.",
  ],
  conclusion:
    "This teardown is an exercise in structured, research-backed UX thinking: every recommendation traces back to a specific hypothesis and a way to measure it, applied to a real e-commerce experience.",
};

export default function NoberoPage() {
  return <CaseStudyPage content={content} />;
}
