import { describe, expect, it } from "vitest";
import { defaultContent, normalizeContent } from "./defaultContent";

describe("normalizeContent", () => {
  it("returns default content when the value is missing or invalid", () => {
    expect(normalizeContent(null)).toBe(defaultContent);
    expect(normalizeContent(undefined)).toBe(defaultContent);
    expect(normalizeContent("invalid")).toBe(defaultContent);
  });

  it("keeps defaults for sections missing from the database", () => {
    const result = normalizeContent({});
    expect(result.work).toEqual(defaultContent.work);
    expect(result.experience).toEqual(defaultContent.experience);
    expect(result.profile).toEqual(defaultContent.profile);
  });

  it("restores empty arrays removed by Firebase Realtime Database", () => {
    const result = normalizeContent({
      work: [
        {
          title: "Project without links",
          description: "Description",
          stack: ["React"],
        },
      ],
      experience: [
        {
          period: "2024",
          role: "Developer",
          company: "Company",
          summary: "Summary",
        },
      ],
      capabilities: [
        {
          title: "Web",
          description: "Description",
        },
      ],
      hero: {
        lede: "Hello",
      },
    });

    expect(result.work[0].links).toEqual([]);
    expect(result.work[0].stack).toEqual(["React"]);
    expect(result.experience[0].points).toEqual([]);
    expect(result.capabilities[0].items).toEqual([]);
    expect(result.hero.headline).toEqual(defaultContent.hero.headline);
    expect(result.hero.lede).toBe("Hello");
  });

  it("merges partial profile fields with the defaults", () => {
    const result = normalizeContent({
      profile: {
        name: "Anelka",
        email: "contact@example.com",
      },
    });

    expect(result.profile.name).toBe("Anelka");
    expect(result.profile.email).toBe("contact@example.com");
    expect(result.profile.github).toBe(defaultContent.profile.github);
  });

  it("converts Firebase objects into arrays", () => {
    const result = normalizeContent({
      stack: {
        first: { label: "Languages", items: "JavaScript" },
        second: { label: "Databases", items: "MySQL" },
      },
    });

    expect(result.stack).toEqual([
      { label: "Languages", items: "JavaScript" },
      { label: "Databases", items: "MySQL" },
    ]);
  });
});
