import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  status: text("status").notNull(), // New, Contacted, Qualified, Proposal, Negotiation, Won
  value: integer("value").notNull(),
  lastContact: timestamp("last_contact").defaultNow(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  priority: text("priority").notNull(), // high, medium, low
  assignee: text("assignee").notNull(),
  dueTime: text("due_time").notNull(),
  completed: boolean("completed").default(false),
});

export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, lastContact: true });
export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true, completed: true });

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
