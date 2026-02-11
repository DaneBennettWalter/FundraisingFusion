import { pgTable, text, serial, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  isAdmin: boolean("is_admin").default(false),
  lastLogin: timestamp("last_login"),
});

export const prayerRequests = pgTable("prayer_requests", {
  id: serial("id").primaryKey(),
  name: text("name"),
  email: text("email"),
  request: text("request").notNull(),
  isUrgent: boolean("is_urgent").default(false),
  isPublic: boolean("is_public").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const donations = pgTable("donations", {
  id: serial("id").primaryKey(),
  name: text("name"),
  email: text("email"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  tierLevel: text("tier_level"), // "seat", "pew", "partnership"
  isMonthly: boolean("is_monthly").default(false),
  paymentIntentId: text("payment_intent_id"),
  stripeCustomerId: text("stripe_customer_id"),
  status: text("status").default("pending"), // "pending", "completed", "failed", "refunded"
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
  joinCommunityVoices: boolean("join_community_voices").default(false),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const volunteers = pgTable("volunteers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  availability: text("availability"),
  skills: text("skills").array(),
  sharedPlatforms: text("shared_platforms").array(),
  status: text("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  isAdmin: true,
});

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export const insertPrayerRequestSchema = createInsertSchema(prayerRequests).pick({
  name: true,
  email: true,
  request: true,
  isUrgent: true,
  isPublic: true,
});

export const insertDonationSchema = createInsertSchema(donations).pick({
  name: true,
  email: true,
  amount: true,
  tierLevel: true,
  isMonthly: true,
  joinCommunityVoices: true,
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
  name: true,
  email: true,
  subject: true,
  message: true,
});

export const insertVolunteerSchema = createInsertSchema(volunteers).pick({
  name: true,
  email: true,
  phone: true,
  availability: true,
  skills: true,
  sharedPlatforms: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LoginData = z.infer<typeof loginSchema>;

export type InsertPrayerRequest = z.infer<typeof insertPrayerRequestSchema>;
export type PrayerRequest = typeof prayerRequests.$inferSelect;

export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type Donation = typeof donations.$inferSelect;

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;

export type InsertVolunteer = z.infer<typeof insertVolunteerSchema>;
export type Volunteer = typeof volunteers.$inferSelect;
