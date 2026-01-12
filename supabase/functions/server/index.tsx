import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-37f5b158/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all projects
app.get("/make-server-37f5b158/projects", async (c) => {
  try {
    const projectList = await kv.get("project_list");
    return c.json({ projects: projectList || [] });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return c.json({ error: "Failed to fetch projects", details: String(error) }, 500);
  }
});

// Get a specific project
app.get("/make-server-37f5b158/projects/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const project = await kv.get(`project:${id}`);
    
    if (!project) {
      return c.json({ error: "Project not found" }, 404);
    }
    
    return c.json({ project });
  } catch (error) {
    console.error("Error fetching project:", error);
    return c.json({ error: "Failed to fetch project", details: String(error) }, 500);
  }
});

// Create a new project
app.post("/make-server-37f5b158/projects", async (c) => {
  try {
    const body = await c.req.json();
    const { id, title, subtitle, data } = body;
    
    if (!id || !title) {
      return c.json({ error: "Project ID and title are required" }, 400);
    }
    
    // Get current project list
    const projectList = await kv.get("project_list") || [];
    
    // Check if project already exists
    const existingIndex = projectList.findIndex((p: any) => p.id === id);
    if (existingIndex !== -1) {
      return c.json({ error: "Project with this ID already exists" }, 409);
    }
    
    const now = new Date().toISOString();
    
    // Create project metadata
    const projectMeta = {
      id,
      title,
      subtitle: subtitle || "",
      createdAt: now,
      updatedAt: now,
    };
    
    // Add to project list
    projectList.push(projectMeta);
    await kv.set("project_list", projectList);
    
    // Save project data
    const projectData = {
      ...data,
      lastSaved: now,
    };
    await kv.set(`project:${id}`, projectData);
    
    return c.json({ project: projectMeta, data: projectData }, 201);
  } catch (error) {
    console.error("Error creating project:", error);
    return c.json({ error: "Failed to create project", details: String(error) }, 500);
  }
});

// Update a project
app.put("/make-server-37f5b158/projects/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { title, subtitle, data } = body;
    
    // Get current project list
    const projectList = await kv.get("project_list") || [];
    
    // Find project in list
    const projectIndex = projectList.findIndex((p: any) => p.id === id);
    if (projectIndex === -1) {
      return c.json({ error: "Project not found" }, 404);
    }
    
    const now = new Date().toISOString();
    
    // Update project metadata
    projectList[projectIndex] = {
      ...projectList[projectIndex],
      title: title || projectList[projectIndex].title,
      subtitle: subtitle !== undefined ? subtitle : projectList[projectIndex].subtitle,
      updatedAt: now,
    };
    
    await kv.set("project_list", projectList);
    
    // Update project data
    const projectData = {
      ...data,
      lastSaved: now,
    };
    await kv.set(`project:${id}`, projectData);
    
    return c.json({ project: projectList[projectIndex], data: projectData });
  } catch (error) {
    console.error("Error updating project:", error);
    return c.json({ error: "Failed to update project", details: String(error) }, 500);
  }
});

// Delete a project
app.delete("/make-server-37f5b158/projects/:id", async (c) => {
  try {
    const id = c.req.param("id");
    
    // Get current project list
    const projectList = await kv.get("project_list") || [];
    
    // Remove project from list
    const newProjectList = projectList.filter((p: any) => p.id !== id);
    
    if (newProjectList.length === projectList.length) {
      return c.json({ error: "Project not found" }, 404);
    }
    
    await kv.set("project_list", newProjectList);
    
    // Delete project data
    await kv.del(`project:${id}`);
    
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return c.json({ error: "Failed to delete project", details: String(error) }, 500);
  }
});

Deno.serve(app.fetch);