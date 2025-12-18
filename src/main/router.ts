import { router } from "./trpc_conf";
import { materialsRouter } from "./routers/materials";
import { categoryRouter } from "./routers/category";

export const appRouter = router({
  materials: materialsRouter,
  category: categoryRouter,
});

export type AppRouter = typeof appRouter;
