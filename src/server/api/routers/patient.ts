import { z } from "zod";
import { createTRPCRouter, protectedProcedure , publicProcedure} from "~/server/api/trpc";


const pacienteSchema = z.object({
  name: z.string().min(1),
  birthDate: z.coerce.date(),
  phone: z.string().min(10).regex(/^\d+$/, "Apenas números"), 
  cpf: z.string().optional().refine(val => !val || val.length === 11, "CPF deve ter 11 dígitos"),
});
export const patientRouter = createTRPCRouter({

  Search: publicProcedure
    .input(z.object({search: z.string()}))
    .query(async ({ ctx , input }) => {
        if (input.search.length < 1) {
          return [];
        }
        const patients = await ctx.db.patient.findMany(
          {where:{
              name: {
                contains: input.search,
                mode: "insensitive"
            }},
            take:10
          })
        return patients;
  }),

  //aqui é pra criar um novo paciente 
  create: protectedProcedure
    .input(pacienteSchema)
    .mutation( async ({input, ctx}) => {
        const paciente = await ctx.db.patient.create({ 
          data: {...input,
            userId: ctx.session.user.id

          },
        })

          return paciente 
        }
        
    )
});
