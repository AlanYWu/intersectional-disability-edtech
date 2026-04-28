import type { Zine } from "./types";

export const introZine: Zine = {
  slug: "intro",
  title: "What does technology owe a disabled student?",
  subtitle: "An intersectional opening to ed-tech and K–12 disability.",
  estimatedReadMin: 5,
  accent: { primary: "#3a3f8c", secondary: "#d4a017", ink: "#7a2e2a" },
  scenes: [
    {
      id: "title",
      kind: "title",
      heading: "What does technology owe a disabled student?",
      body: "An intersectional opening to ed-tech and K–12 disability education.",
      motion: { enter: "fade" },
    },
    {
      id: "vignette",
      kind: "story",
      heading: "Maya is twelve.",
      body:
        "Her IEP says she needs assistive reading software. The district issued the laptop. The login expired in October. The substitute didn't have the password. By December her reading scores had dropped a grade level. The technology was provided. The technology was not present.",
      motion: { enter: "slide-up" },
    },
    {
      id: "question",
      kind: "callout",
      heading: "This is the question this project asks.",
      body:
        "When we say ed-tech is good for students with disabilities, we are making a claim about access, not about hardware. Who actually arrives at access — and who is left at the login screen?",
    },
    {
      id: "scope",
      kind: "stat",
      stat: {
        value: "~7.5M",
        label: "K–12 students served under IDEA in U.S. public schools",
        source: "U.S. Dept. of Education, IDEA Sec. 618 data",
      },
    },
    {
      id: "quote-foundation",
      kind: "quote",
      pullquote: {
        text:
          "Disability is not a deficit located in the body. It is a relationship between bodies and the worlds we have built.",
        attribution: "after Garland-Thomson",
      },
      motion: { enter: "fade", sticky: true },
    },
    {
      id: "models",
      kind: "image",
      heading: "Three frames.",
      image: {
        src: "/zines/intro/models.svg",
        alt:
          "Three labeled circles: medical model (disability as individual deficit), social model (disability produced by environments), disability justice (disability constituted at the intersection of race, class, gender, and access).",
        caption: "From medical → social → justice. Each frame asks a different question of technology.",
      },
    },
    {
      id: "intersectional-why",
      kind: "body",
      heading: "Why intersectionality matters here.",
      body:
        "A student is not 'a disabled student' alone. She is also racialized, classed, gendered, languaged, located. Ed-tech meets her at all of these at once. A tool that works for a white middle-class autistic boy in a suburban district may fail a Black autistic girl in a Title-I rural school — not because the tool 'doesn't work,' but because access is constituted at the intersection of identity and infrastructure.",
    },
    {
      id: "stat-disprop",
      kind: "stat",
      stat: {
        value: "2.0×",
        label:
          "Black students are about twice as likely as white peers to be identified for emotional disturbance under IDEA",
        source: "U.S. Dept. of Education OCR; Annamma et al., DisCrit",
      },
    },
    {
      id: "stat-broadband",
      kind: "stat",
      stat: {
        value: "1 in 4",
        label:
          "low-income households with school-age children lack reliable home broadband",
        source: "Pew Research Center; FCC Broadband Deployment Reports",
      },
    },
    {
      id: "threads",
      kind: "callout",
      heading: "Three threads we follow.",
      body:
        "**RQ1.** Does ed-tech narrow or widen access gaps?  \n**RQ2.** Do online platforms empower families navigating special-ed law?  \n**RQ3.** Who benefits from digital advocacy — and who is left out?",
    },
    {
      id: "quote-ambivalence",
      kind: "quote",
      pullquote: {
        text:
          "Access is never neutral. It is always built — and what gets built depends on whose body is imagined as the user.",
        attribution: "after Hamraie, Building Access",
      },
    },
    {
      id: "honesty",
      kind: "body",
      heading: "What this project does not claim.",
      body:
        "We do not claim ed-tech is bad. We do not claim it is good. We claim that the question is wrongly framed when it asks 'does technology help disabled students?' — and rightly framed when it asks 'help which disabled students, under which conditions, against which barriers, in whose interests?'",
    },
    {
      id: "navigate",
      kind: "endnote",
      heading: "How to navigate the rest of the site.",
      body:
        "Read the three-thread essays in any order. The synthesis pulls them together. The companion zine *Who does digital advocacy reach?* sits in dialogue with this one.",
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
