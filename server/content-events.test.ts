import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

vi.mock("./db", async importOriginal => {
  const actual = await importOriginal<typeof import("./db")>();
  return {
    ...actual,
    recordContentEvent: vi.fn(),
  };
});

import * as db from "./db";
import { appRouter } from "./routers";

function createPublicContext(userAgent = "LocalMate test agent"): TrpcContext {
  return {
    user: null,
    req: {
      ip: "203.0.113.7",
      headers: {
        "x-forwarded-for": "203.0.113.7",
        "user-agent": userAgent,
      },
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("operations.recordContentEvent", () => {
  beforeEach(() => {
    vi.mocked(db.recordContentEvent).mockReset().mockResolvedValue(undefined);
  });

  it("records an anonymous blog view without requiring authentication", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    const result = await caller.operations.recordContentEvent({
      eventType: "blog_view",
      blogPostId: 17,
      pagePath: "/blog/a-slower-first-day-in-chengdu",
      referrerPath: "/blog",
    });

    expect(result).toEqual({ success: true, recorded: true });
    expect(db.recordContentEvent).toHaveBeenCalledOnce();
    expect(db.recordContentEvent).toHaveBeenCalledWith({
      eventType: "blog_view",
      blogPostId: 17,
      pagePath: "/blog/a-slower-first-day-in-chengdu",
      referrerPath: "/blog",
      sessionHash: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
  });

  it("records a guide card click with the associated guide", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await caller.operations.recordContentEvent({
      eventType: "guide_card_click",
      guideId: 9,
      pagePath: "/guides?interest=food",
    });

    expect(db.recordContentEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        eventType: "guide_card_click",
        guideId: 9,
        pagePath: "/guides?interest=food",
        sessionHash: expect.stringMatching(/^[a-f0-9]{64}$/),
      }),
    );
  });

  it("records a guide profile view with the associated guide", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    const result = await caller.operations.recordContentEvent({
      eventType: "guide_view",
      guideId: 12,
      pagePath: "/guides/celine",
      referrerPath: "/blog/chengdu-panda-base-guide",
    });

    expect(result).toEqual({ success: true, recorded: true });
    expect(db.recordContentEvent).toHaveBeenCalledWith(
      expect.objectContaining({ eventType: "guide_view", guideId: 12, pagePath: "/guides/celine" }),
    );
  });

  it("skips search-engine crawlers without writing", async () => {
    const caller = appRouter.createCaller(
      createPublicContext("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"),
    );

    const result = await caller.operations.recordContentEvent({ eventType: "guide_view", guideId: 12, pagePath: "/guides/celine" });

    expect(result).toEqual({ success: true, recorded: false });
    expect(db.recordContentEvent).not.toHaveBeenCalled();
  });

  it("does not fail the request when the database write fails", async () => {
    vi.mocked(db.recordContentEvent).mockRejectedValueOnce(new Error("Data truncated for column 'eventType'"));
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const caller = appRouter.createCaller(createPublicContext());

    const result = await caller.operations.recordContentEvent({ eventType: "guide_view", guideId: 12, pagePath: "/guides/celine" });

    expect(result).toEqual({ success: true, recorded: false });
    warn.mockRestore();
  });

  it.each([
    { eventType: "blog_view" as const, pagePath: "/blog/missing-post" },
    { eventType: "guide_card_click" as const, pagePath: "/guides" },
    { eventType: "guide_view" as const, pagePath: "/guides/celine" },
  ])("rejects $eventType when its content identifier is missing", async input => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(caller.operations.recordContentEvent(input)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(db.recordContentEvent).not.toHaveBeenCalled();
  });

  it("rejects unsupported event types before writing", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.operations.recordContentEvent({
        eventType: "profile_view",
        guideId: 9,
        pagePath: "/guides/example",
      } as never),
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(db.recordContentEvent).not.toHaveBeenCalled();
  });
});
