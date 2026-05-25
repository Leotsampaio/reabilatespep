import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const evolutionRouter = createTRPCRouter({
  // Criar evolução
  create: protectedProcedure
    .input(
      z.object({
        patientId: z.string(),
        text: z.string().min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.evolution.create({ data: input });
    }),

  // Listar evoluções de um paciente
  getByPatient: protectedProcedure
    .input(z.object({ patientId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.evolution.findMany({
        where: { patientId: input.patientId },
        orderBy: { createdAt: "desc" },
      });
    }),

  // Editar evolução
  update: protectedProcedure
    .input(z.object({ id: z.string(), text: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.evolution.update({
        where: { id: input.id },
        data: { text: input.text },
      });
    }),

  // Deletar evolução
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.evolution.delete({ where: { id: input.id } });
    }),
});