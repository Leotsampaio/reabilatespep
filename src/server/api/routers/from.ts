import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { FormType } from "../../../../generated/prisma";

const formSectionSchema = z.object({
  sectionNumber: z.number().int().positive(),
  data: z.unknown(),
});

export const formRouter = createTRPCRouter({
  // Criar formulário com seções
  create: protectedProcedure
    .input(
      z.object({
        patientId: z.string(),
        type: z.nativeEnum(FormType),
        sections: z.array(formSectionSchema).min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.form.create({
        data: {
          patientId: input.patientId,
          type: input.type,
          sections: {
            create: input.sections.map((s) => ({
              sectionNumber: s.sectionNumber,
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              data: s.data as any,
            })),
          },
        },
        include: { sections: true },
      });
    }),

  // Listar formulários de um paciente
  getByPatient: protectedProcedure
    .input(z.object({ patientId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.form.findMany({
        where: { patientId: input.patientId },
        include: { sections: { orderBy: { sectionNumber: "asc" } } },
        orderBy: { createdAt: "desc" },
      });
    }),

  // Buscar formulário por id
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.form.findUnique({
        where: { id: input.id },
        include: { sections: { orderBy: { sectionNumber: "asc" } } },
      });
    }),

  // Deletar formulário
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.form.delete({ where: { id: input.id } });
    }),
});