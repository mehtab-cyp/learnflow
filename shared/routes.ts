import { z } from 'zod';
import { insertTopicSchema, insertContentItemSchema, insertUserPreferencesSchema, topics, contentItems, userPreferences } from './schema';
import { users } from './models/auth';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
};

const ContentItemWithSaved = z.custom<typeof contentItems.$inferSelect & { saved: boolean, topicName?: string }>();

export const api = {
  me: {
    get: {
      method: 'GET' as const,
      path: '/api/me' as const,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      }
    }
  },
  topics: {
    list: {
      method: 'GET' as const,
      path: '/api/topics' as const,
      responses: {
        200: z.array(z.custom<typeof topics.$inferSelect>()),
      }
    },
    userTopics: {
      method: 'GET' as const,
      path: '/api/user/topics' as const,
      responses: {
        200: z.array(z.custom<typeof topics.$inferSelect>()),
        401: errorSchemas.unauthorized,
      }
    },
    saveUserTopics: {
      method: 'POST' as const,
      path: '/api/user/topics' as const,
      input: z.object({ topicIds: z.array(z.number()) }),
      responses: {
        200: z.object({ success: z.boolean() }),
        401: errorSchemas.unauthorized,
      }
    }
  },
  preferences: {
    get: {
      method: 'GET' as const,
      path: '/api/user/preferences' as const,
      responses: {
        200: z.custom<typeof userPreferences.$inferSelect>(),
        401: errorSchemas.unauthorized,
      }
    },
    update: {
      method: 'PUT' as const,
      path: '/api/user/preferences' as const,
      input: insertUserPreferencesSchema.partial(),
      responses: {
        200: z.custom<typeof userPreferences.$inferSelect>(),
        401: errorSchemas.unauthorized,
      }
    }
  },
  feed: {
    list: {
      method: 'GET' as const,
      path: '/api/feed' as const,
      responses: {
        200: z.array(ContentItemWithSaved),
        401: errorSchemas.unauthorized,
      }
    }
  },
  library: {
    list: {
      method: 'GET' as const,
      path: '/api/library' as const,
      responses: {
        200: z.array(ContentItemWithSaved),
        401: errorSchemas.unauthorized,
      }
    },
    toggleSave: {
      method: 'POST' as const,
      path: '/api/library/toggle' as const,
      input: z.object({ contentId: z.number(), saved: z.boolean() }),
      responses: {
        200: z.object({ success: z.boolean() }),
        401: errorSchemas.unauthorized,
      }
    }
  },
  chat: {
    message: {
      method: 'POST' as const,
      path: '/api/chat/message' as const,
      input: z.object({ contentId: z.number(), message: z.string() }),
      responses: {
        200: z.object({ reply: z.string() }),
        401: errorSchemas.unauthorized,
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
