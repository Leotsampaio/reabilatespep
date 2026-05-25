import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";
import { patientRouter } from "./routers/patient";
import { formRouter } from "./routers/from.ts";
import { photoRouter } from "./routers/photo.ts";
import { evolutionRouter } from "./routers/evolution.ts";
import { declarationRouter } from "./routers/declaration.ts";

export const appRouter = createTRPCRouter({
  patient: patientRouter,
  form: formRouter,
  photo: photoRouter,
  evolution: evolutionRouter,
  declaration: declarationRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);