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
    const t1 = await storage.createTopic({ name: "Technology", emoji: "💻", category: "Tech" });
    const t2 = await storage.createTopic({ name: "Business", emoji: "📈", category: "Finance" });
    const t3 = await storage.createTopic({ name: "Science", emoji: "🔬", category: "Education" });
    const t4 = await storage.createTopic({ name: "Health", emoji: "🧠", category: "Wellness" });
    const t5 = await storage.createTopic({ name: "Design", emoji: "🎨", category: "Art" });

    if (t1) {
      await storage.createContentItem({
        title: "The Future of AI in Development",
        type: "Article",
        source: "TechDaily",
        summary: "How AI is reshaping the way developers write and review code.",
        url: "https://example.com/ai",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        topicId: t1.id,
      });

      await storage.createContentItem({
        title: "Understanding Microservices",
        type: "Video",
        source: "YouTube",
        summary: "A 10-minute guide to microservice architecture.",
        url: "https://example.com/microservices",
        imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
        topicId: t1.id,
      });
    }

    if (t2) {
      await storage.createContentItem({
        title: "Startup Funding 101",
        type: "Audio",
        source: "Startup Podcast",
        summary: "Learn the basics of Seed vs Series A rounds.",
        url: "https://example.com/funding",
        imageUrl: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=800",
        topicId: t2.id,
      });
    }
  }
}
