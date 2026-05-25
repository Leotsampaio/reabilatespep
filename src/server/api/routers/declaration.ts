import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const declarationRouter = createTRPCRouter({
  // Criar declaração
  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        date: z.coerce.date(),
        time: z.string().min(1), // ex: "50 minutos" ou "1 hora"
        professional: z.string().min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.declaration.create({ data: input });
    }),

  // Listar todas as declarações
  getAll: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.declaration.findMany({
      orderBy: { createdAt: "desc" },
    });
  }),

  // Buscar por id
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.declaration.findUnique({ where: { id: input.id } });
    }),

  // Deletar declaração
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.declaration.delete({ where: { id: input.id } });
    }),
});