import { siteConfig } from "@/lib/site";

/**
 * Public entries for /portfolio. Each entry is a professional role at a named
 * organisation; none of them records an investment. Edit the copy here; the
 * page only renders it. Keep URLs in lib/site.ts, and leave `href` off any
 * organisation whose official site has not been confirmed.
 */
export type PortfolioEntry = {
  organisation: string;
  role: string;
  description: string;
  href?: string;
};

export const building: PortfolioEntry[] = [
  {
    organisation: "MOTIF 54",
    role: "Founder",
    description:
      "An advisory and investment business focused on Africa’s industrial development, working across critical minerals, energy and digital infrastructure.",
    href: siteConfig.motif54Url,
  },
  {
    organisation: "CopperCloud",
    role: "Co-founder",
    description:
      "Developing compute infrastructure for Africa, bringing together power generation, data centres and productive enterprise. Starting in Zambia.",
    href: siteConfig.copperCloudUrl,
  },
  {
    organisation: "Kafwego Resources",
    role: "Co-founder & Interim CFO",
    description:
      "A mineral exploration and development company focused on Zambia’s geological potential.",
  },
];

export const advising: PortfolioEntry[] = [
  {
    organisation: "JéGO Technologies",
    role: "Advisor",
    description:
      "Electric mobility and clean energy solutions, integrating electric vehicles, charging infrastructure and fleet management technology.",
    href: siteConfig.jegoUrl,
  },
  {
    organisation: "Expeditionary",
    role: "Advisor",
    description:
      "Combining human expertise and artificial intelligence to help businesses navigate complex, high-stakes negotiations.",
    href: siteConfig.expeditionaryUrl,
  },
  {
    organisation: "Whipsmart Ventures",
    role: "Advisor",
    description:
      "A venture capital firm investing in space technology and deep technology companies where software creates a lasting competitive advantage.",
  },
  {
    organisation: "Amazethu",
    role: "Advisor",
    description: "Using technology to help people learn languages more effectively.",
  },
];

export const boardsCurrent: PortfolioEntry[] = [
  {
    organisation: "BongoHive",
    role: "Board Member",
    description: "Supporting entrepreneurship, innovation and technology development in Zambia.",
  },
  {
    organisation: "African Diaspora Investment Fund",
    role: "Board Advisor",
    description: "Mobilising diaspora capital for investment in Africa.",
  },
  {
    organisation: "Luma Circle",
    role: "Board Advisor",
    description: "Helping women build wealth through collective investment circles.",
  },
];

export const boardsPrevious: PortfolioEntry[] = [
  {
    organisation: "Kalene Education Fund",
    role: "Chair",
    description: "Supporting access to education in Zambia.",
  },
  {
    organisation: "Restless Development USA",
    role: "Board Member",
    description:
      "Supporting young people around the world to lead change in their communities.",
  },
];
