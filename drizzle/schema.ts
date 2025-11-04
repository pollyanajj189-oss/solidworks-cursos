import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Tabela de Categorias de Cursos
export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

// Tabela de Cursos
export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description").notNull(),
  fullDescription: text("fullDescription"),
  categoryId: int("categoryId").notNull(),
  price: int("price").notNull(), // Preço em centavos
  duration: varchar("duration", { length: 50 }), // Ex: "40 horas"
  level: mysqlEnum("level", ["Básico", "Intermediário", "Avançado"]).notNull(),
  imageUrl: varchar("imageUrl", { length: 500 }),
  videoUrl: varchar("videoUrl", { length: 500 }),
  rating: int("rating").default(0), // Avaliação média * 10 (ex: 48 = 4.8)
  enrollmentCount: int("enrollmentCount").default(0),
  isActive: int("isActive").default(1), // 1 = ativo, 0 = inativo
  modules: text("modules"), // JSON array de módulos
  requirements: text("requirements"), // JSON array de requisitos
  learningPoints: text("learningPoints"), // JSON array do que vai aprender
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

// Tabela de Matrículas
export const enrollments = mysqlTable("enrollments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  courseId: int("courseId").notNull(),
  status: mysqlEnum("status", ["pending", "active", "completed", "cancelled"]).default("pending").notNull(),
  progress: int("progress").default(0), // Progresso em porcentagem
  enrolledAt: timestamp("enrolledAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = typeof enrollments.$inferInsert;

// Tabela de Depoimentos
export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  courseId: int("courseId").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  role: varchar("role", { length: 200 }),
  company: varchar("company", { length: 200 }),
  avatarUrl: varchar("avatarUrl", { length: 500 }),
  rating: int("rating").notNull(), // 1 a 5
  content: text("content").notNull(),
  isApproved: int("isApproved").default(0), // 1 = aprovado, 0 = pendente
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

// Tabela de Contatos
export const contacts = mysqlTable("contacts", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "read", "replied"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Contact = typeof contacts.$inferSelect;
export type InsertContact = typeof contacts.$inferInsert;

// Tabela de Vídeos/Aulas
export const lessons = mysqlTable("lessons", {
  id: int("id").autoincrement().primaryKey(),
  courseId: int("courseId").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  videoUrl: varchar("videoUrl", { length: 500 }).notNull(), // URL do vídeo no S3
  duration: int("duration"), // Duração em segundos
  order: int("order").notNull().default(0), // Ordem da aula no curso
  isPreview: boolean("isPreview").default(false), // Se é aula de preview gratuita
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lesson = typeof lessons.$inferSelect;
export type InsertLesson = typeof lessons.$inferInsert;

// Tabela de Progresso de Aulas
export const lessonProgress = mysqlTable("lesson_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: int("lessonId").notNull(),
  completed: boolean("completed").default(false),
  watchedDuration: int("watchedDuration").default(0), // Tempo assistido em segundos
  lastWatchedAt: timestamp("lastWatchedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LessonProgress = typeof lessonProgress.$inferSelect;
export type InsertLessonProgress = typeof lessonProgress.$inferInsert;

// Tabela de Pagamentos
export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  courseId: int("courseId").notNull(),
  amount: int("amount").notNull(), // Valor em centavos
  currency: varchar("currency", { length: 3 }).default("BRL").notNull(),
  status: mysqlEnum("status", ["pending", "processing", "completed", "failed", "refunded"]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 50 }), // stripe, mercadopago, etc
  transactionId: varchar("transactionId", { length: 200 }), // ID da transação no gateway
  metadata: text("metadata"), // JSON com dados adicionais
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;
// Tabela de Mentorias
export const mentorships = mysqlTable("mentorships", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  company: varchar("company", { length: 200 }),
  companySize: varchar("companySize", { length: 100 }), // Ex: "1-10", "11-50", "51-200", etc
  position: varchar("position", { length: 100 }), // Cargo na empresa
  challenges: text("challenges").notNull(), // Principais desafios
  objectives: text("objectives").notNull(), // Objetivos com a mentoria
  preferredSchedule: varchar("preferredSchedule", { length: 100 }), // Horário preferido
  status: mysqlEnum("status", ["new", "contacted", "scheduled", "in_progress", "completed", "cancelled"]).default("new").notNull(),
  notes: text("notes"), // Notas internas do admin
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Mentorship = typeof mentorships.$inferSelect;
export type InsertMentorship = typeof mentorships.$inferInsert;

// Tabela de Consultorias
export const consultancies = mysqlTable("consultancies", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  company: varchar("company", { length: 200 }).notNull(),
  companySize: varchar("companySize", { length: 100 }), // Ex: "1-10", "11-50", "51-200", etc
  industry: varchar("industry", { length: 100 }), // Setor/indústria
  serviceType: varchar("serviceType", { length: 100 }).notNull(), // Tipo de consultoria desejada
  currentSituation: text("currentSituation").notNull(), // Situação atual da empresa
  expectedResults: text("expectedResults").notNull(), // Resultados esperados
  timeline: varchar("timeline", { length: 100 }), // Prazo desejado
  budget: varchar("budget", { length: 100 }), // Orçamento estimado
  status: mysqlEnum("status", ["new", "analyzing", "proposal_sent", "negotiating", "approved", "in_progress", "completed", "cancelled"]).default("new").notNull(),
  notes: text("notes"), // Notas internas do admin
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Consultancy = typeof consultancies.$inferSelect;
export type InsertConsultancy = typeof consultancies.$inferInsert;
