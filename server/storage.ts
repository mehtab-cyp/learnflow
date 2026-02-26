import { db } from "./db";
import {
  topics, userTopics, contentItems, userSavedItems, userPreferences,
  type Topic, type InsertTopic,
  type ContentItem, type InsertContentItem,
  type UserPreference, type InsertUserPreference
} from "@shared/schema";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  getTopics(): Promise<Topic[]>;
  getUserTopics(userId: string): Promise<Topic[]>;
  saveUserTopics(userId: string, topicIds: number[]): Promise<void>;
  
  getUserPreferences(userId: string): Promise<UserPreference | undefined>;
  updateUserPreferences(userId: string, prefs: Partial<InsertUserPreference>): Promise<UserPreference>;
  
  getFeed(userId?: string): Promise<(ContentItem & { saved: boolean })[]>;
  getLibrary(userId: string): Promise<(ContentItem & { saved: boolean })[]>;
  toggleSaveContent(userId: string, contentId: number, saved: boolean): Promise<void>;
  
  createTopic(topic: InsertTopic): Promise<Topic | undefined>;
  createContentItem(item: InsertContentItem): Promise<ContentItem>;
}

export class DatabaseStorage implements IStorage {
  async getTopics(): Promise<Topic[]> {
    return await db.select().from(topics);
  }

  async getUserTopics(userId: string): Promise<Topic[]> {
    const rows = await db.select({
      topic: topics
    })
    .from(userTopics)
    .innerJoin(topics, eq(userTopics.topicId, topics.id))
    .where(eq(userTopics.userId, userId));
    return rows.map(r => r.topic);
  }

  async saveUserTopics(userId: string, topicIds: number[]): Promise<void> {
    await db.delete(userTopics).where(eq(userTopics.userId, userId));
    if (topicIds.length > 0) {
      await db.insert(userTopics).values(
        topicIds.map(tid => ({ userId, topicId: tid }))
      );
    }
  }

  async getUserPreferences(userId: string): Promise<UserPreference | undefined> {
    const [prefs] = await db.select().from(userPreferences).where(eq(userPreferences.userId, userId));
    return prefs;
  }

  async updateUserPreferences(userId: string, prefs: Partial<InsertUserPreference>): Promise<UserPreference> {
    const [updated] = await db.insert(userPreferences)
      .values({ userId, ...prefs })
      .onConflictDoUpdate({
        target: userPreferences.userId,
        set: prefs
      })
      .returning();
    return updated;
  }

  async getFeed(userId?: string): Promise<(ContentItem & { saved: boolean })[]> {
    const items = await db.select().from(contentItems).orderBy(desc(contentItems.createdAt));
    if (!userId) {
      return items.map(item => ({ ...item, saved: false }));
    }
    
    const saved = await db.select().from(userSavedItems).where(eq(userSavedItems.userId, userId));
    const savedSet = new Set(saved.map(s => s.contentId));
    
    return items.map(item => ({
      ...item,
      saved: savedSet.has(item.id)
    }));
  }

  async getLibrary(userId: string): Promise<(ContentItem & { saved: boolean })[]> {
    const rows = await db.select({ item: contentItems })
      .from(userSavedItems)
      .innerJoin(contentItems, eq(userSavedItems.contentId, contentItems.id))
      .where(eq(userSavedItems.userId, userId))
      .orderBy(desc(userSavedItems.createdAt));
      
    return rows.map(r => ({ ...r.item, saved: true }));
  }

  async toggleSaveContent(userId: string, contentId: number, saved: boolean): Promise<void> {
    if (saved) {
      await db.insert(userSavedItems).values({ userId, contentId }).onConflictDoNothing();
    } else {
      await db.delete(userSavedItems).where(and(
        eq(userSavedItems.userId, userId),
        eq(userSavedItems.contentId, contentId)
      ));
    }
  }

  async createTopic(topic: InsertTopic): Promise<Topic | undefined> {
    const [created] = await db.insert(topics).values(topic).onConflictDoNothing().returning();
    return created;
  }

  async createContentItem(item: InsertContentItem): Promise<ContentItem> {
    const [created] = await db.insert(contentItems).values(item).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
