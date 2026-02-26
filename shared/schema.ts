import { pgTable, text, serial, integer, boolean, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// --- EXPORT AUTH TABLES ---
export { users, sessions } from "./models/auth";
import { users } from "./models/auth";

// --- TOPICS ---
export const topics = pgTable("topics", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  emoji: text("emoji"),
  category: text("category"),
});

// --- USER TOPICS (Many to Many) ---
export const userTopics = pgTable("user_topics", {
  userId: varchar("user_id").notNull().references(() => users.id),
  topicId: integer("topic_id").notNull().references(() => topics.id),
}, (t) => [primaryKey({ columns: [t.userId, t.topicId] })]);

import { varchar } from "drizzle-orm/pg-core";

// --- CONTENT ITEMS ---
export const contentItems = pgTable("content_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(), // 'video', 'audio', 'article'
  source: text("source").notNull(), 
  url: text("url"),
  imageUrl: text("image_url"),
  summary: text("summary").notNull(),
  content: text("content"), 
  topicId: integer("topic_id").references(() => topics.id),
  isPremium: boolean("is_premium").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// --- USER SAVED ITEMS ---
export const userSavedItems = pgTable("user_saved_items", {
  userId: varchar("user_id").notNull().references(() => users.id),
  contentId: integer("content_id").notNull().references(() => contentItems.id),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.contentId] })]);

// --- USER PREFERENCES ---
export const userPreferences = pgTable("user_preferences", {
  userId: varchar("user_id").primaryKey().references(() => users.id),
  dailyGoalMins: integer("daily_goal_mins").default(15),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  theme: text("theme").default("dark"),
});

// --- SCHEMAS ---
export const insertTopicSchema = createInsertSchema(topics).omit({ id: true });
export const insertContentItemSchema = createInsertSchema(contentItems).omit({ id: true, createdAt: true });
export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({ userId: true });

// --- TYPES ---
export type Topic = typeof topics.$inferSelect;
export type InsertTopic = z.infer<typeof insertTopicSchema>;

export type ContentItem = typeof contentItems.$inferSelect;
export type InsertContentItem = z.infer<typeof insertContentItemSchema>;

export type UserSavedItem = typeof userSavedItems.$inferSelect;

export type UserPreference = typeof userPreferences.$inferSelect;
export type InsertUserPreference = z.infer<typeof insertUserPreferencesSchema>;
