import { router } from "./trpc_conf";
import { materialsRouter } from "./routers/materials";
import { categoryRouter } from "./routers/category";
import { customerTypeRouter } from "./routers/customer-type";

export const appRouter = router({
  materials: materialsRouter,
  category: categoryRouter,
  customerType: customerTypeRouter,
});

export type AppRouter = typeof appRouter;
