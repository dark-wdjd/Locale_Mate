import { createHash } from "node:crypto";
import { z } from "zod";
import * as db from "../db";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";

const requestType = z.enum(["claim", "correction", "opt_out", "removal"]);
const requestStatus = z.enum(["pending", "reviewing", "resolved", "rejected"]);
const contentEventInput = z
  .object({
    eventType: z.enum(["blog_view", "guide_card_click", "guide_view"]),
    pagePath: z.string().min(1).max(500),
    guideId: z.number().int().positive().nullable().optional(),
    blogPostId: z.number().int().positive().nullable().optional(),
    referrerPath: z.string().max(500).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.eventType === "blog_view" && !value.blogPostId) {
      ctx.addIssue({ code: "custom", path: ["blogPostId"], message: "blogPostId is required for blog views" });
    }
    if (value.eventType === "guide_card_click" && !value.guideId) {
      ctx.addIssue({ code: "custom", path: ["guideId"], message: "guideId is required for guide card clicks" });
    }
    if (value.eventType === "guide_view" && !value.guideId) {
      ctx.addIssue({ code: "custom", path: ["guideId"], message: "guideId is required for guide views" });
    }
  });

// Search-engine crawlers run our JavaScript too; counting them would inflate the
// per-guide view numbers we plan to show guides.
const BOT_USER_AGENT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|bingpreview/i;

export const operationsRouter = router({
  submit: publicProcedure
    .input(
      z.object({
        guideId: z.number().int().positive().nullable().optional(),
        requestType,
        requesterName: z.string().trim().min(2).max(160),
        requesterEmail: z.string().trim().email().max(320),
        relationship: z.string().trim().min(2).max(200),
        message: z.string().trim().min(30).max(8000),
        evidenceUrl: z.string().url().max(2048).nullable().optional(),
      }),
    )
    .mutation(({ input }) => db.submitClaimRequest(input)),

  recordContentEvent: publicProcedure.input(contentEventInput).mutation(async ({ input, ctx }) => {
    const userAgent = ctx.req.headers["user-agent"] ?? "";
    if (BOT_USER_AGENT.test(userAgent)) return { success: true, recorded: false } as const;
    const forwarded = ctx.req.headers["x-forwarded-for"];
    const clientHint = `${Array.isArray(forwarded) ? forwarded[0] : forwarded ?? ctx.req.ip}|${userAgent}`;
    const salt = `${process.env.JWT_SECRET ?? "localmate"}|${new Date().toISOString().slice(0, 10)}`;
    const sessionHash = createHash("sha256").update(`${salt}|${clientHint}`).digest("hex");
    try {
      await db.recordContentEvent({ ...input, sessionHash });
    } catch (error) {
      // Analytics must never break a page view (e.g. before a new event type is migrated).
      console.warn("[analytics] could not record content event", input.eventType, error instanceof Error ? error.message : error);
      return { success: true, recorded: false } as const;
    }
    return { success: true, recorded: true } as const;
  }),

  adminList: adminProcedure.input(z.object({ status: requestStatus.optional() }).default({})).query(({ input }) => db.listClaimRequests(input.status)),

  adminUpdate: adminProcedure
    .input(z.object({ id: z.number().int().positive(), status: requestStatus, adminNote: z.string().max(8000).nullable().optional() }))
    .mutation(({ input }) => {
      const { id, ...values } = input;
      return db.updateClaimRequest(id, values);
    }),

  analytics: adminProcedure.query(() => db.getAnalyticsSummary()),
});
