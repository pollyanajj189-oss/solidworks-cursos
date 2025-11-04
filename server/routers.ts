import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Rotas de Cursos (Públicas)
  courses: router({
    list: publicProcedure.query(async () => {
      const { getAllCourses } = await import("./db");
      return await getAllCourses();
    }),
    getById: publicProcedure.input(z.number()).query(async ({ input }) => {
      const { getCourseById } = await import("./db");
      return await getCourseById(input);
    }),
    getBySlug: publicProcedure.input(z.string()).query(async ({ input }) => {
      const { getCourseBySlug } = await import("./db");
      return await getCourseBySlug(input);
    }),
  }),

  // Rotas de Categorias (Públicas)
  categories: router({
    list: publicProcedure.query(async () => {
      const { getAllCategories } = await import("./db");
      return await getAllCategories();
    }),
  }),

  // Rotas de Depoimentos (Públicas)
  testimonials: router({
    listApproved: publicProcedure.query(async () => {
      const { getApprovedTestimonials } = await import("./db");
      return await getApprovedTestimonials();
    }),
  }),

  // Rotas de Contato (Públicas)
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2),
          email: z.string().email(),
          phone: z.string().optional(),
          subject: z.string().min(3),
          message: z.string().min(10),
        })
      )
      .mutation(async ({ input }) => {
        const { createContact } = await import("./db");
        await createContact(input);
        return { success: true, message: "Mensagem enviada com sucesso!" };
      }),
  }),

  // Rotas Admin (Protegidas)
  admin: router({
    // Cursos
    courses: router({
      list: protectedProcedure.query(async ({ ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getAllCourses } = await import("./db");
        return await getAllCourses(false);
      }),
      create: protectedProcedure
        .input(
          z.object({
            title: z.string(),
            slug: z.string(),
            description: z.string(),
            fullDescription: z.string().optional(),
            categoryId: z.number(),
            price: z.number(),
            duration: z.string().optional(),
            level: z.enum(["Básico", "Intermediário", "Avançado"]),
            imageUrl: z.string().optional(),
            modules: z.string().optional(),
            requirements: z.string().optional(),
            learningPoints: z.string().optional(),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { createCourse } = await import("./db");
          return await createCourse(input);
        }),
      update: protectedProcedure
        .input(
          z.object({
            id: z.number(),
            updates: z.object({
              title: z.string().optional(),
              description: z.string().optional(),
              price: z.number().optional(),
              isActive: z.number().optional(),
            }),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { updateCourse } = await import("./db");
          return await updateCourse(input.id, input.updates);
        }),
      delete: protectedProcedure.input(z.number()).mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { deleteCourse } = await import("./db");
        return await deleteCourse(input);
      }),
    }),
    // Depoimentos
    testimonials: router({
      listAll: protectedProcedure.query(async ({ ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getAllTestimonials } = await import("./db");
        return await getAllTestimonials();
      }),
      approve: protectedProcedure.input(z.number()).mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { updateTestimonial } = await import("./db");
        return await updateTestimonial(input, { isApproved: 1 });
      }),
      delete: protectedProcedure.input(z.number()).mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { deleteTestimonial } = await import("./db");
        return await deleteTestimonial(input);
      }),
    }),
    // Contatos
    contacts: router({
      listAll: protectedProcedure.query(async ({ ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getAllContacts } = await import("./db");
        return await getAllContacts();
      }),
      updateStatus: protectedProcedure
        .input(
          z.object({
            id: z.number(),
            status: z.enum(["new", "read", "replied"]),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { updateContactStatus } = await import("./db");
          return await updateContactStatus(input.id, input.status);
        }),
    }),
    // Matrículas
    enrollments: router({
      list: protectedProcedure.query(async ({ ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getAllEnrollments } = await import("./db");
        return await getAllEnrollments();
      }),
      cancel: protectedProcedure
        .input(z.object({ id: z.number() }))
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { cancelEnrollment } = await import("./db");
          await cancelEnrollment(input.id);
          return { success: true };
        }),
    }),
    // Mentorias
    mentorships: router({
      listAll: protectedProcedure.query(async ({ ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getAllMentorships } = await import("./db");
        return await getAllMentorships();
      }),
      getById: protectedProcedure.input(z.number()).query(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getMentorshipById } = await import("./db");
        return await getMentorshipById(input);
      }),
      updateStatus: protectedProcedure
        .input(
          z.object({
            id: z.number(),
            status: z.enum(["new", "contacted", "scheduled", "in_progress", "completed", "cancelled"]),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { updateMentorshipStatus } = await import("./db");
          return await updateMentorshipStatus(input.id, input.status);
        }),
      update: protectedProcedure
        .input(
          z.object({
            id: z.number(),
            updates: z.object({
              notes: z.string().optional(),
              status: z.enum(["new", "contacted", "scheduled", "in_progress", "completed", "cancelled"]).optional(),
            }),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { updateMentorship } = await import("./db");
          return await updateMentorship(input.id, input.updates);
        }),
      delete: protectedProcedure.input(z.number()).mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { deleteMentorship } = await import("./db");
        return await deleteMentorship(input);
      }),
    }),
    // Consultorias
    consultancies: router({
      listAll: protectedProcedure.query(async ({ ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getAllConsultancies } = await import("./db");
        return await getAllConsultancies();
      }),
      getById: protectedProcedure.input(z.number()).query(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { getConsultancyById } = await import("./db");
        return await getConsultancyById(input);
      }),
      updateStatus: protectedProcedure
        .input(
          z.object({
            id: z.number(),
            status: z.enum(["new", "analyzing", "proposal_sent", "negotiating", "approved", "in_progress", "completed", "cancelled"]),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { updateConsultancyStatus } = await import("./db");
          return await updateConsultancyStatus(input.id, input.status);
        }),
      update: protectedProcedure
        .input(
          z.object({
            id: z.number(),
            updates: z.object({
              notes: z.string().optional(),
              status: z.enum(["new", "analyzing", "proposal_sent", "negotiating", "approved", "in_progress", "completed", "cancelled"]).optional(),
            }),
          })
        )
        .mutation(async ({ input, ctx }) => {
          if (ctx.user.role !== "admin") {
            throw new Error("Acesso negado");
          }
          const { updateConsultancy } = await import("./db");
          return await updateConsultancy(input.id, input.updates);
        }),
      delete: protectedProcedure.input(z.number()).mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Acesso negado");
        }
        const { deleteConsultancy } = await import("./db");
        return await deleteConsultancy(input);
      }),
    }),
  }),
});

export type AppRouter = typeof appRouter;
