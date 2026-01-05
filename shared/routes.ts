import { z } from 'zod';
import { insertLeadSchema, insertTaskSchema, leads, tasks } from './schema';

export const api = {
  leads: {
    list: {
      method: 'GET' as const,
      path: '/api/leads',
      responses: { 200: z.array(z.custom<typeof leads.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/leads',
      input: insertLeadSchema,
      responses: { 201: z.custom<typeof leads.$inferSelect>() },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/leads/:id',
      input: insertLeadSchema.partial(),
      responses: { 200: z.custom<typeof leads.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/leads/:id',
      responses: { 204: z.void() },
    },
  },
  tasks: {
    list: {
      method: 'GET' as const,
      path: '/api/tasks',
      responses: { 200: z.array(z.custom<typeof tasks.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/tasks',
      input: insertTaskSchema,
      responses: { 201: z.custom<typeof tasks.$inferSelect>() },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/tasks/:id',
      input: insertTaskSchema.partial(),
      responses: { 200: z.custom<typeof tasks.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/tasks/:id',
      responses: { 204: z.void() },
    },
  },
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
