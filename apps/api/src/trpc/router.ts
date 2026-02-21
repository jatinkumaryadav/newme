// Minimal tRPC-style router placeholder for Vercel edge migration.
export const appRouter = {
  health: () => ({ ok: true })
};

export type AppRouter = typeof appRouter;
