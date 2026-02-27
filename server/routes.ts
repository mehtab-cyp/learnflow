import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { registerAuthRoutes, isAuthenticated, setupAuth } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get(api.me.get.path, isAuthenticated, async (req: any, res) => {
    res.json(req.user.claims); 
  });

  app.get(api.topics.list.path, async (req, res) => {
    const topicsList = await storage.getTopics();
    res.json(topicsList);
  });

  app.get(api.topics.userTopics.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const userTopics = await storage.getUserTopics(userId);
    res.json(userTopics);
  });

  app.post(api.topics.saveUserTopics.path, isAuthenticated, async (req: any, res) => {
    try {
      const { topicIds } = api.topics.saveUserTopics.input.parse(req.body);
      const userId = req.user.claims.sub;
      await storage.saveUserTopics(userId, topicIds);
      res.json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.preferences.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    let prefs = await storage.getUserPreferences(userId);
    if (!prefs) {
      prefs = await storage.updateUserPreferences(userId, { dailyGoalMins: 15, theme: 'dark', onboardingCompleted: false });
    }
    res.json(prefs);
  });

  app.put(api.preferences.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.preferences.update.input.parse(req.body);
      const userId = req.user.claims.sub;
      const updated = await storage.updateUserPreferences(userId, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.feed.list.path, async (req: any, res) => {
    const userId = req.isAuthenticated() ? req.user.claims.sub : undefined;
    const feed = await storage.getFeed(userId);
    res.json(feed);
  });

  app.get(api.library.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const library = await storage.getLibrary(userId);
    res.json(library);
  });

  app.post(api.library.toggleSave.path, isAuthenticated, async (req: any, res) => {
    try {
      const { contentId, saved } = api.library.toggleSave.input.parse(req.body);
      const userId = req.user.claims.sub;
      await storage.toggleSaveContent(userId, contentId, saved);
      res.json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.post(api.chat.message.path, isAuthenticated, async (req: any, res) => {
    try {
      const { contentId, message } = api.chat.message.input.parse(req.body);
      const reply = `That's an interesting point about the article! I can help you summarize it or explore specific concepts. What would you like to know?`;
      res.json({ reply });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingTopics = await storage.getTopics();
  if (existingTopics.length === 0) {
    const t1 = await storage.createTopic({ name: "Global Innovation", emoji: "🌐", category: "Trends" });
    const t2 = await storage.createTopic({ name: "Strategic Design", emoji: "📐", category: "Creative" });
    const t3 = await storage.createTopic({ name: "Neuroscience", emoji: "🧠", category: "Science" });
    const t4 = await storage.createTopic({ name: "Sustainable Growth", emoji: "🌿", category: "Economy" });
    const t5 = await storage.createTopic({ name: "Productivity Systems", emoji: "⚡", category: "Meta" });

    if (t1) {
      await storage.createContentItem({
        title: "The Silent Architecture of Decisions",
        type: "Analysis",
        source: "Cognitive Weekly",
        summary: "An exploration into how subtle environmental cues and digital interfaces shape our daily choices more than we realize.",
        url: "#",
        imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
        topicId: t1.id,
      });

      await storage.createContentItem({
        title: "Micro-Habits for Macro Returns",
        type: "Guide",
        source: "The Modern Stoic",
        summary: "Why the compounding effect of small, intentional actions outweighs large, infrequent bursts of motivation.",
        url: "#",
        imageUrl: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1200",
        topicId: t1.id,
      });
    }

    if (t2) {
      await storage.createContentItem({
        title: "The Intersection of Ethics and AI",
        type: "Podcast",
        source: "Future Dialect",
        summary: "Navigating the grey areas of algorithmic bias and the responsibility of the modern technologist.",
        url: "#",
        imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4628c6750?auto=format&fit=crop&q=80&w=1200",
        topicId: t2.id,
      });
    }
  }
}
