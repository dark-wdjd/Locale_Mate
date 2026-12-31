// Topic landing pages (/guides/topic/:slug) and the article <-> guide matching
// built on them. Shared by the React pages and server/_core/seo.ts so the
// server-rendered HTML and the app always show the same text and links.

export type TopicFaq = { q: string; a: string };

export type Topic = {
  slug: string; // URL segment under /guides/topic/
  tag: string; // guide tag slug that selects the guides
  label: string; // short link text, e.g. "Panda Base guides"
  cardTitle: string; // heading of the guide box shown on matching articles
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  articleSlugs: string[]; // related reading, in order
  faq: TopicFaq[];
};

const DIRECTORY_NOTE =
  "MeetChengdu compiles these profiles from guides' own public posts. We don't take bookings or commission, so contact guides directly and check their credentials and prices yourself.";

export const TOPICS: Topic[] = [
  {
    slug: "pandas",
    tag: "pandas",
    label: "Panda Base guides",
    cardTitle: "English-speaking guides for the Panda Base",
    metaTitle: "English-Speaking Panda Base Guides in Chengdu",
    metaDescription:
      "Find English-speaking guides who work at the Chengdu Panda Base: what a guide adds, when to go, and profiles compiled from guides' public posts.",
    intro: [
      "You can visit the Chengdu Panda Base on your own, but an English-speaking guide or licensed docent can explain which panda is which and how the breeding programme works, and plan your route around feeding time so you see the pandas while they're active.",
      DIRECTORY_NOTE,
    ],
    articleSlugs: ["chengdu-panda-base-guide", "best-time-to-visit-chengdu-panda-base", "english-speaking-guide-chengdu-cost", "panda-volunteer-chengdu"],
    faq: [
      {
        q: "Do I need a guide for the Chengdu Panda Base?",
        a: "No. Signs are in English and many visitors go on their own. A guide helps most if you want commentary on panda behaviour and breeding, help with booking and transport, or a route planned around the morning feeding time.",
      },
      {
        q: "When is the best time to visit?",
        a: "Go at opening time (7:30 from March to October, 8:00 from November to February), when the pandas are eating and most active. October–November and March–April are the most comfortable months.",
      },
      {
        q: "How much does a guide cost?",
        a: "Published 2026 rates for a guide alone are around ¥600–800 per group for a full day, and less for a half day. Transport and tickets are usually extra.",
      },
    ],
  },
  {
    slug: "sanxingdui",
    tag: "sanxingdui",
    label: "Sanxingdui guides",
    cardTitle: "English-speaking guides for Sanxingdui",
    metaTitle: "English-Speaking Sanxingdui Museum Guides",
    metaDescription:
      "English-speaking guides who offer commentary at the Sanxingdui Museum near Chengdu, why a guide helps here, and how to plan the day trip.",
    intro: [
      "Sanxingdui is one of the museums where a guide makes the biggest difference. The Bronze Age culture behind the famous masks left no writing that has been deciphered, so much of the meaning comes from interpretation, and the new halls are large.",
      DIRECTORY_NOTE,
    ],
    articleSlugs: ["sanxingdui-from-chengdu", "english-speaking-guide-chengdu-cost"],
    faq: [
      {
        q: "Is there English information at Sanxingdui?",
        a: "There are English labels, and audio guides can be rented (about ¥30–50 according to 2026 guides). A human guide can give far more context about the pits, the finds and the debates around them.",
      },
      {
        q: "How do I get there from Chengdu?",
        a: "Take a high-speed train from Chengdu East to Guanghan North (about 18–20 minutes), then bus No. 13 or a short taxi. Book museum tickets in advance with your passport.",
      },
    ],
  },
  {
    slug: "western-sichuan",
    tag: "western-sichuan",
    label: "Western Sichuan guides",
    cardTitle: "English-speaking guides for western Sichuan",
    metaTitle: "English-Speaking Guides for Jiuzhaigou & Western Sichuan",
    metaDescription:
      "English-speaking guides for Jiuzhaigou, Huanglong, Siguniang Mountain and other western Sichuan routes, compiled from guides' public posts.",
    intro: [
      "Western Sichuan's mountain routes (Jiuzhaigou and Huanglong, Siguniang Mountain, Bipenggou, and the Tibetan areas of Ganzi and Aba) involve long drives, altitude and changing road conditions. An English-speaking guide who knows the routes can handle the logistics and explain the culture along the way.",
      DIRECTORY_NOTE,
    ],
    articleSlugs: ["chengdu-to-jiuzhaigou-by-train", "leshan-giant-buddha-day-trip", "dujiangyan-qingcheng-day-trip", "chengdu-travel-guide", "chengdu-in-winter"],
    faq: [
      {
        q: "Can I visit Jiuzhaigou as a day trip from Chengdu?",
        a: "No, it's too far. Plan at least two nights.",
      },
      {
        q: "What does a multi-day guided trip usually include?",
        a: "Usually the guide's fee plus a car and driver, with fuel, tolls and the driver's meals; tickets and hotels are often extra. Agree everything in writing before you go.",
      },
    ],
  },
  {
    slug: "tea-culture",
    tag: "tea-culture",
    label: "Tea culture guides",
    cardTitle: "Guides who share Chengdu's tea culture",
    metaTitle: "Chengdu Teahouse & Tea Culture Guides in English",
    metaDescription:
      "English-speaking Chengdu guides who share teahouse culture: People's Park, mahjong, tea and the slow side of everyday Chengdu life.",
    intro: [
      "Chengdu's teahouses are where the city's famous slow pace is easiest to see: tea in a park, games of mahjong and long conversations. A local guide can explain the etiquette, order for you and take you beyond the best-known spots.",
      DIRECTORY_NOTE,
    ],
    articleSlugs: ["chengdu-teahouses-mahjong", "tea-food-and-neighborhoods-chengdu", "first-48-hours-in-chengdu", "chengdu-in-winter"],
    faq: [
      {
        q: "Where can I experience teahouse culture in Chengdu?",
        a: "People's Park is the classic place to start, with tea, card games and dancing. Wenshu Monastery also has a calm teahouse in its grounds.",
      },
    ],
  },
  {
    slug: "city-tours",
    tag: "city-classics",
    label: "Chengdu city tour guides",
    cardTitle: "English-speaking guides for Chengdu city tours",
    metaTitle: "English-Speaking Chengdu City Tour Guides",
    metaDescription:
      "English-speaking guides for Chengdu's classic sights: People's Park, Wenshu Monastery, Kuanzhai Alley, Wuhou Shrine, Du Fu Thatched Cottage and food.",
    intro: [
      "Most first-time visitors spend a day or two on Chengdu's classics: People's Park and its teahouses, Wenshu Monastery, Kuanzhai Alley and Jinli, Wuhou Shrine, Du Fu Thatched Cottage, and a hot pot dinner. The guides below publicly describe English-language city tours.",
      DIRECTORY_NOTE,
    ],
    articleSlugs: ["first-48-hours-in-chengdu", "getting-around-chengdu", "chengdu-travel-guide", "chengdu-museums"],
    faq: [
      {
        q: "How many days do I need in Chengdu?",
        a: "Two days covers the Panda Base, a teahouse, the old lanes and hot pot. Three to four days lets you add a day trip such as Sanxingdui or Leshan.",
      },
      {
        q: "Do I need a guide in Chengdu?",
        a: "No. The metro and DiDi make it easy to get around on your own. A guide adds context, local food and help with bookings.",
      },
    ],
  },
];

// Articles whose readers are likely looking for a particular kind of guide.
export const ARTICLE_TOPIC: Record<string, string> = {
  "chengdu-panda-base-guide": "pandas",
  "best-time-to-visit-chengdu-panda-base": "pandas",
  "sanxingdui-from-chengdu": "sanxingdui",
  "tea-food-and-neighborhoods-chengdu": "tea-culture",
  "first-48-hours-in-chengdu": "city-tours",
  "getting-around-chengdu": "city-tours",
  "chengdu-travel-guide": "city-tours",
  "chengdu-in-winter": "city-tours",
  "english-speaking-guide-chengdu-cost": "city-tours",
  "leshan-giant-buddha-day-trip": "western-sichuan",
  "chengdu-to-chongqing-day-trip": "city-tours",
  "dujiangyan-qingcheng-day-trip": "western-sichuan",
  "chengdu-teahouses-mahjong": "tea-culture",
  "chengdu-to-jiuzhaigou-by-train": "western-sichuan",
  "panda-volunteer-chengdu": "pandas",
  "chengdu-museums": "city-tours",
};

// Always worth reading before contacting any guide.
export const HIRING_ARTICLE_SLUG = "how-to-hire-english-speaking-guide-chengdu";

export const topicBySlug = (slug: string) => TOPICS.find(topic => topic.slug === slug);
export const topicByTag = (tag: string) => TOPICS.find(topic => topic.tag === tag);
export const topicPath = (topic: Pick<Topic, "slug">) => `/guides/topic/${topic.slug}`;

// Topics a guide belongs to, most specific first (rarer topics say more about the guide).
const SPECIFICITY = ["sanxingdui", "tea-culture", "pandas", "western-sichuan", "city-tours"];
export const topicsForTags = (tagSlugs: string[]) =>
  TOPICS.filter(topic => tagSlugs.includes(topic.tag)).sort((a, b) => SPECIFICITY.indexOf(a.slug) - SPECIFICITY.indexOf(b.slug));

// Related-reading slugs for a guide: topic articles first, then always the hiring checklist.
export function readingSlugsForTags(tagSlugs: string[], limit = 3) {
  const slugs: string[] = [];
  for (const topic of topicsForTags(tagSlugs)) for (const slug of topic.articleSlugs) if (!slugs.includes(slug) && slug !== HIRING_ARTICLE_SLUG) slugs.push(slug);
  return [...slugs.slice(0, limit - 1), HIRING_ARTICLE_SLUG];
}
