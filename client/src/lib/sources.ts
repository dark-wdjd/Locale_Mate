// Human-readable platform names for guide sources. "website" sources come from
// several platforms (TripAdvisor, ToursByLocals, a guide's own site), so name them
// from the URL rather than showing a generic "Website".

type SourceLike = { platform: string; url: string; isPrimary?: boolean | number | null };

const HOST_NAMES: [RegExp, string][] = [
  [/(^|\.)tripadvisor\./i, "TripAdvisor"],
  [/(^|\.)toursbylocals\.com$/i, "ToursByLocals"],
  [/(^|\.)gowithguide\.com$/i, "GoWithGuide"],
  [/(^|\.)xiaohongshu\.com$/i, "Xiaohongshu"],
  [/(^|\.)douyin\.com$/i, "Douyin"],
];

export function sourcePlatformName(source: SourceLike, fallback = "Website"): string {
  if (source.platform === "xiaohongshu") return "Xiaohongshu";
  if (source.platform === "douyin") return "Douyin";
  try {
    const host = new URL(source.url).hostname.replace(/^www\./, "");
    for (const [pattern, name] of HOST_NAMES) if (pattern.test(host)) return name;
    return source.platform === "website" ? host : fallback;
  } catch {
    return fallback;
  }
}

// The platform where the guide's public name (displayName) comes from.
export function primarySourcePlatform(sources: SourceLike[]): string | null {
  const primary = sources.find(source => Boolean(source.isPrimary)) ?? sources[0];
  return primary ? sourcePlatformName(primary) : null;
}
