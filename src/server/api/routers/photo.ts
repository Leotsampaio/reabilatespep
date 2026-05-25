import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const photoRouter = createTRPCRouter({
  // Adicionar foto a um paciente
  create: protectedProcedure
    .input(
      z.object({
        patientId: z.string(),
        imageUrl: z.string().url(),
        description: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.photo.create({ data: input });
    }),

  // Listar fotos de um paciente
  getByPatient: protectedProcedure
    .input(z.object({ patientId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.photo.findMany({
        where: { patientId: input.patientId },
        orderBy: { createdAt: "desc" },
      });
    }),

  // Deletar foto
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.photo.delete({ where: { id: input.id } });
    }),
});