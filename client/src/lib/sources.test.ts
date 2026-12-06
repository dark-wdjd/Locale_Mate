import { describe, expect, it } from "vitest";
import { primarySourcePlatform, sourcePlatformName } from "./sources";

describe("sourcePlatformName", () => {
  it("names platforms from the source URL", () => {
    expect(sourcePlatformName({ platform: "xiaohongshu", url: "https://www.xiaohongshu.com/user/profile/abc" })).toBe("Xiaohongshu");
    expect(sourcePlatformName({ platform: "website", url: "https://www.tripadvisor.com/Attraction_Review-g297463-d2415503" })).toBe("TripAdvisor");
    expect(sourcePlatformName({ platform: "website", url: "https://www.toursbylocals.com/tour-guides/china/chengdu/guide-profile/amy-x" })).toBe("ToursByLocals");
    expect(sourcePlatformName({ platform: "website", url: "https://example-guide.cn/about" })).toBe("example-guide.cn");
  });

  it("uses the primary source for the guide's public name", () => {
    expect(
      primarySourcePlatform([
        { platform: "website", url: "https://www.tripadvisor.co.uk/x", isPrimary: 0 },
        { platform: "website", url: "https://www.toursbylocals.com/x", isPrimary: 1 },
      ]),
    ).toBe("ToursByLocals");
    expect(primarySourcePlatform([])).toBeNull();
  });
});
