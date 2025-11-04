import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  categories, 
  courses, 
  InsertCourse, 
  enrollments, 
  InsertEnrollment, 
  testimonials, 
  InsertTestimonial, 
  contacts, 
  InsertContact,
  mentorships,
  InsertMentorship,
  consultancies,
  InsertConsultancy
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ===== CATEGORIES =====
export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(categories);
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ===== COURSES =====
export async function getAllCourses(activeOnly = true) {
  const db = await getDb();
  if (!db) return [];
  if (activeOnly) {
    return await db.select().from(courses).where(eq(courses.isActive, 1));
  }
  return await db.select().from(courses);
}

export async function getCourseById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCourseBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(courses).where(eq(courses.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCoursesByCategory(categoryId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(courses).where(eq(courses.categoryId, categoryId));
}

export async function createCourse(course: InsertCourse) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(courses).values(course);
  return result;
}

export async function updateCourse(id: number, updates: Partial<InsertCourse>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(courses).set(updates).where(eq(courses.id, id));
}

export async function deleteCourse(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(courses).where(eq(courses.id, id));
}

// ===== ENROLLMENTS =====
export async function createEnrollment(enrollment: InsertEnrollment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(enrollments).values(enrollment);
}

export async function getUserEnrollments(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(enrollments).where(eq(enrollments.userId, userId));
}

export async function getCourseEnrollments(courseId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(enrollments).where(eq(enrollments.courseId, courseId));
}

// ===== TESTIMONIALS =====
export async function getApprovedTestimonials() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(testimonials).where(eq(testimonials.isApproved, 1));
}

export async function getAllTestimonials() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(testimonials);
}

export async function createTestimonial(testimonial: InsertTestimonial) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(testimonials).values(testimonial);
}

export async function updateTestimonial(id: number, updates: Partial<InsertTestimonial>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(testimonials).set(updates).where(eq(testimonials.id, id));
}

export async function deleteTestimonial(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(testimonials).where(eq(testimonials.id, id));
}

// ===== CONTACTS =====
export async function createContact(contact: InsertContact) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(contacts).values(contact);
}

export async function getAllContacts() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(contacts);
}

export async function updateContactStatus(id: number, status: "new" | "read" | "replied") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(contacts).set({ status }).where(eq(contacts.id, id));
}

// ===== ENROLLMENTS =====
export async function getAllEnrollments() {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({
      id: enrollments.id,
      userId: enrollments.userId,
      studentName: users.name,
      studentEmail: users.email,
      status: enrollments.status,
      progress: enrollments.progress,
      enrolledAt: enrollments.enrolledAt,
      courseId: enrollments.courseId,
      courseName: courses.title,
    })
    .from(enrollments)
    .leftJoin(users, eq(enrollments.userId, users.id))
    .leftJoin(courses, eq(enrollments.courseId, courses.id))
    .orderBy(desc(enrollments.enrolledAt));
  
  return result;
}

export async function cancelEnrollment(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(enrollments).set({ status: "cancelled" }).where(eq(enrollments.id, id));
}

// ===== MENTORSHIPS =====
export async function getAllMentorships() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(mentorships).orderBy(desc(mentorships.createdAt));
}

export async function getMentorshipById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(mentorships).where(eq(mentorships.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createMentorship(mentorship: InsertMentorship) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(mentorships).values(mentorship);
}

export async function updateMentorshipStatus(id: number, status: "new" | "contacted" | "scheduled" | "in_progress" | "completed" | "cancelled") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(mentorships).set({ status }).where(eq(mentorships.id, id));
}

export async function updateMentorship(id: number, updates: Partial<InsertMentorship>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(mentorships).set(updates).where(eq(mentorships.id, id));
}

export async function deleteMentorship(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(mentorships).where(eq(mentorships.id, id));
}

// ===== CONSULTANCIES =====
export async function getAllConsultancies() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(consultancies).orderBy(desc(consultancies.createdAt));
}

export async function getConsultancyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(consultancies).where(eq(consultancies.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createConsultancy(consultancy: InsertConsultancy) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(consultancies).values(consultancy);
}

export async function updateConsultancyStatus(id: number, status: "new" | "analyzing" | "proposal_sent" | "negotiating" | "approved" | "in_progress" | "completed" | "cancelled") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(consultancies).set({ status }).where(eq(consultancies.id, id));
}

export async function updateConsultancy(id: number, updates: Partial<InsertConsultancy>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(consultancies).set(updates).where(eq(consultancies.id, id));
}

export async function deleteConsultancy(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(consultancies).where(eq(consultancies.id, id));
}
