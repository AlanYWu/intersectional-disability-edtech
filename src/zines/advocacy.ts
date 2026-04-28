import type { Zine } from "./types";

export const advocacyZine: Zine = {
  slug: "advocacy",
  title: "Who does digital advocacy reach?",
  subtitle: "Online platforms, special-ed law, and the politics of access.",
  estimatedReadMin: 7,
  accent: { primary: "#1f6e6e", secondary: "#e07b5f", ink: "#1a1a1a" },
  scenes: [
    {
      id: "title",
      kind: "title",
      heading: "Who does digital advocacy reach?",
      body:
        "On Facebook groups, IEP disputes, language barriers, and the fiction of \"online\" as universal access.",
      motion: { enter: "fade" },
    },
    {
      id: "parent-vignette",
      kind: "story",
      heading: "Tuesday, 11:47 p.m.",
      body:
        "A parent posts in a 47,000-member Facebook group: *the district says my son doesn't qualify for an IEP because his grades are passing. is that legal?* Twelve replies in nine minutes. One links to a Wrightslaw article. One links to a federal court ruling. One says: *here is the exact email script I used last year. it worked.*  \n\nThis is digital advocacy. It works. For her.",
      motion: { enter: "slide-up" },
    },
    {
      id: "question",
      kind: "callout",
      heading: "When advocacy moves online, who gains and who loses?",
      body:
        "Online communities have transformed special-education advocacy. They have also redrawn the map of who can advocate at all.",
    },
    {
      id: "growth-stat",
      kind: "stat",
      stat: {
        value: "100K+",
        label:
          "members in the largest U.S. parent-led IEP/504 advocacy Facebook groups",
        source: "Public group counts (Meta), 2024",
      },
    },
    {
      id: "definition",
      kind: "body",
      heading: "What we mean by digital advocacy.",
      body:
        "We mean the everyday tactics — peer-to-peer info sharing, template letters, shared scripts, viral campaigns, organized pressure on districts — conducted through online platforms. This is distinct from formal nonprofit advocacy (COPAA, Wrightslaw) and from individual due-process litigation, though it interacts with both.",
    },
    {
      id: "ecosystem",
      kind: "image",
      heading: "The ecosystem.",
      image: {
        src: "/zines/advocacy/ecosystem.svg",
        alt:
          "Diagram showing five interconnected nodes: parent-led Facebook groups, TikTok creator advocacy, Wrightslaw and COPAA institutional sites, district-targeted petition campaigns (Change.org), and disability-justice grassroots networks. Arrows indicate information flow and tactical borrowing between nodes.",
        caption: "Information and tactics travel between layers. Access to each layer is uneven.",
      },
    },
    {
      id: "demographics-stat",
      kind: "stat",
      stat: {
        value: "≈ 78%",
        label:
          "of active members in major IEP advocacy groups self-identify as English-speaking, college-educated mothers",
        source: "Aggregated from group surveys; see Mendoza et al.",
      },
    },
    {
      id: "parent-quote",
      kind: "quote",
      pullquote: {
        text:
          "I learned more about my daughter's rights from a stranger in a comment thread than from three years of IEP meetings.",
        attribution: "parent, quoted in interview research",
      },
      motion: { sticky: true },
    },
    {
      id: "mech-info",
      kind: "body",
      heading: "Mechanism 1 · Information asymmetry collapses.",
      body:
        "Special-education law is dense, jurisdictional, and historically locked behind specialist knowledge. Online communities crowdsource interpretation. A parent can learn, in an evening, what would have taken a paid advocate three meetings to convey.",
    },
    {
      id: "mech-mutual-aid",
      kind: "body",
      heading: "Mechanism 2 · Tactical mutual aid.",
      body:
        "Members share exact email scripts, citation pulls, recordings of past district behavior, and emotional scaffolding before high-stakes meetings. This is not 'support'; it is rehearsal — the same kind unions and tenant groups have always done, now at platform scale.",
    },
    {
      id: "mech-language",
      kind: "body",
      heading: "Mechanism 3 · The language wall.",
      body:
        "Most of this content is English-only. Parents who navigate IEPs in Spanish, Mandarin, Haitian Creole, Somali, or Vietnamese encounter a near-empty digital advocacy landscape. The federal right to translated IEP documents exists; the parallel digital infrastructure to *understand* those documents does not.",
    },
    {
      id: "mech-platform",
      kind: "body",
      heading: "Mechanism 4 · Platform capture.",
      body:
        "When advocacy lives on Meta and TikTok, advocacy lives at the discretion of Meta and TikTok. Algorithmic suppression of disability content is documented. Group bans, shadow-bans, and reach throttling can erase a community's archive overnight. The infrastructure is rented, not owned.",
    },
    {
      id: "mech-broadband",
      kind: "body",
      heading: "Mechanism 5 · The broadband floor.",
      body:
        "You cannot participate in a 47,000-member group from a phone with capped data on a hotspot that drops at 9 p.m. The most underserved families — rural, low-income, often the families with the most acute special-ed needs — meet digital advocacy through the smallest window.",
    },
    {
      id: "broadband-stat",
      kind: "stat",
      stat: {
        value: "17%",
        label:
          "of rural Americans still lack access to broadband at FCC's minimum benchmark speeds",
        source: "FCC Broadband Deployment Report 2023",
      },
    },
    {
      id: "scholar-quote",
      kind: "quote",
      pullquote: {
        text:
          "Disability is the original test case for the internet's access claims — and the persistent counter-evidence to them.",
        attribution: "after Ellcessor, Restricted Access",
      },
    },
    {
      id: "missing",
      kind: "callout",
      heading: "Who is missing from the room?",
      body:
        "Non-English-dominant families. Families without home broadband. Disabled adults navigating their own services who lack a parent-proxy in these spaces. Students themselves — almost none of whom shape the advocacy that shapes their education.",
    },
    {
      id: "proposals",
      kind: "body",
      heading: "What better infrastructure would look like.",
      body:
        "**1.** Multilingual peer-advocacy networks funded as public infrastructure, not platform-dependent.  \n**2.** Broadband as a special-education accommodation under IDEA, not an adjacent issue.  \n**3.** Youth-led advocacy spaces designed by disabled students, not for them.",
    },
    {
      id: "links",
      kind: "endnote",
      heading: "Organizations doing this work.",
      body:
        "Disability Rights Education & Defense Fund (DREDF). Council of Parent Attorneys and Advocates (COPAA). Sins Invalid. National Federation of Families. (Full list with descriptions on the [Resources](/blog/resources/) page.)",
    },
    {
      id: "access-statement",
      kind: "endnote",
      heading: "A note on access.",
      body:
        "This zine is published in two reading modes: scroll-driven (default) and paginated text (alternative). Switch any time using the toggle in the header. All images carry alt text. All sources link to citations on the [References](/blog/references/) page.",
    },
  ],
};
