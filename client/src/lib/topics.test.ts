import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ARTICLE_TOPIC, HIRING_ARTICLE_SLUG, TOPICS, readingSlugsForTags, topicBySlug, topicPath, topicsForTags } from "./topics";

const seed = JSON.parse(readFileSync(new URL("../../../scripts/seed-data.json", import.meta.url), "utf8")) as {
  tags: { slug: string }[];
  articles: { slug: string; status: string }[];
};
const publishedSlugs = new Set(seed.articles.filter(article => article.status === "published").map(article => article.slug));

describe("topics", () => {
  it("builds /guides/topic/ URLs", () => {
    expect(topicPath({ slug: "pandas" })).toBe("/guides/topic/pandas");
  });

  it("orders a guide's topics from most to least specific", () => {
    expect(topicsForTags(["city-classics", "pandas", "sanxingdui"]).map(topic => topic.slug)).toEqual(["sanxingdui", "pandas", "city-tours"]);
  });

  it("always ends related reading with the hiring checklist", () => {
    const slugs = readingSlugsForTags(["pandas"], 3);
    expect(slugs).toHaveLength(3);
    expect(slugs.at(-1)).toBe(HIRING_ARTICLE_SLUG);
    expect(slugs[0]).toBe("chengdu-panda-base-guide");
  });

  it("falls back to the hiring checklist for guides without a topic", () => {
    expect(readingSlugsForTags(["english", "private-tour"])).toEqual([HIRING_ARTICLE_SLUG]);
  });

  it("only points at tags and published articles that exist", () => {
    const tagSlugs = new Set(seed.tags.map(tag => tag.slug));
    for (const topic of TOPICS) {
      expect(tagSlugs.has(topic.tag), `tag ${topic.tag}`).toBe(true);
      for (const slug of topic.articleSlugs) expect(publishedSlugs.has(slug), `article ${slug}`).toBe(true);
    }
    for (const [article, topic] of Object.entries(ARTICLE_TOPIC)) {
      expect(publishedSlugs.has(article), `article ${article}`).toBe(true);
      expect(topicBySlug(topic), `topic ${topic}`).toBeDefined();
    }
  });
});
