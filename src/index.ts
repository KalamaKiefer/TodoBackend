import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// GET all tasks
app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" } });

  res.json(tasks);
});

// GET specific task
app.get("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const task = await prisma.task.findUnique({
      where: { id: Number(id) },
    });

    if (!task) return res.status(404).json({ error: "Task not found" });

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch task" });
  }
});

// POST create task
app.post("/tasks", async (req, res) => {
  const { title, color } = req.body;

  if (!title || !color)
    return res.status(400).json({ error: "Title and color required" });

  const task = await prisma.task.create({
    data: { title, color },
  });

  res.json(task);
});

// PUT update task
app.put("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { title, color, completed } = req.body;

  try {
    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: { title, color, completed },
    });

    res.json(task);
  } catch (err) {
    res.status(404).json({ error: "Task not found" });
  }
});

// DELETE task
app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.task.delete({ where: { id: Number(id) } });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(404).json({ error: "Task not found" });
  }
});

app.listen(process.env.PORT || 4000, () => {
  console.log("Server running on http://localhost:4000");
});
