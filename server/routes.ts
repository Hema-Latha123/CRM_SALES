import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Leads
  app.get(api.leads.list.path, async (req, res) => {
    const leads = await storage.getLeads();
    res.json(leads);
  });

  app.post(api.leads.create.path, async (req, res) => {
    try {
      const input = api.leads.create.input.parse(req.body);
      const lead = await storage.createLead(input);
      res.status(201).json(lead);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.leads.update.path, async (req, res) => {
    try {
      const input = api.leads.update.input.parse(req.body);
      const lead = await storage.updateLead(Number(req.params.id), input);
      res.json(lead);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(404).json({ message: "Lead not found" });
    }
  });

  app.delete(api.leads.delete.path, async (req, res) => {
    await storage.deleteLead(Number(req.params.id));
    res.status(204).send();
  });

  // Tasks
  app.get(api.tasks.list.path, async (req, res) => {
    const tasks = await storage.getTasks();
    res.json(tasks);
  });

  app.post(api.tasks.create.path, async (req, res) => {
    try {
      const input = api.tasks.create.input.parse(req.body);
      const task = await storage.createTask(input);
      res.status(201).json(task);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.tasks.update.path, async (req, res) => {
    try {
      const input = api.tasks.update.input.parse(req.body);
      const task = await storage.updateTask(Number(req.params.id), input);
      res.json(task);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(404).json({ message: "Task not found" });
    }
  });

    app.delete(api.tasks.delete.path, async (req, res) => {
    await storage.deleteTask(Number(req.params.id));
    res.status(204).send();
  });

  // Seed data
  const existingLeads = await storage.getLeads();
  if (existingLeads.length === 0) {
    await storage.createLead({
      name: "Alice Thompson",
      email: "alice@digitaldynamics.com",
      company: "Digital Dynamics",
      status: "New",
      value: 15000,
    });
    await storage.createLead({
      name: "Robert Chen",
      email: "robert@cloudfirst.com",
      company: "CloudFirst Inc",
      status: "Contacted",
      value: 28000,
    });
    await storage.createLead({
      name: "Jennifer Martinez",
      email: "jennifer@scalesolutions.com",
      company: "Scale Solutions",
      status: "Qualified",
      value: 45000,
    });
    await storage.createLead({
      name: "William Park",
      email: "william@nextgen.com",
      company: "NextGen Tech",
      status: "New",
      value: 12000,
    });
     await storage.createLead({
      name: "Maria Gonzalez",
      email: "maria@innovationlabs.com",
      company: "Innovation Labs",
      status: "Contacted",
      value: 35000,
    });
  }

  const existingTasks = await storage.getTasks();
  if (existingTasks.length === 0) {
    await storage.createTask({
      title: "Follow up with Acme Corp",
      priority: "high",
      assignee: "John Smith",
      dueTime: "10:00 AM",
    });
    await storage.createTask({
      title: "Send proposal to Tech Solutions",
      priority: "medium",
      assignee: "Sarah Johnson",
      dueTime: "11:30 AM",
    });
    await storage.createTask({
      title: "Demo meeting with Global Industries",
      priority: "high",
      assignee: "Michael Brown",
      dueTime: "2:00 PM",
    });
  }

  return httpServer;
}
