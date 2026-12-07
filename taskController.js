import Task from "../models/Task.js";
import Project from "../models/Project.js";

export async function createTask(req, res, next) {
  try {
    const { title, description, project, assignedTo, dueDate } = req.body;
    if (!title || !project) return res.status(400).json({ success: false, message: "Title and project are required" });
    const parent = await Project.findById(project);
    if (!parent) return res.status(404).json({ success: false, message: "Project not found" });
    const task = await Task.create({ title, description, project, assignedTo: assignedTo || null, dueDate: dueDate || null });
    res.status(201).json({ success: true, task });
  } catch (err) { next(err); }
}

export async function listTasks(req, res, next) {
  try {
    const parent = await Project.findById(req.params.projectId);
    if (!parent) return res.status(404).json({ success: false, message: "Project not found" });
    const permitted = req.user.role === "admin" ||
      String(parent.customer) === String(req.user._id) ||
      String(parent.developer) === String(req.user._id);
    if (!permitted) return res.status(403).json({ success: false, message: "Access denied" });
    const tasks = await Task.find({ project: parent._id }).populate("assignedTo", "name");
    res.json({ success: true, tasks });
  } catch (err) { next(err); }
}

export async function updateTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.id).populate("project");
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    const permitted = req.user.role === "admin" ||
      String(task.project.developer) === String(req.user._id);
    if (!permitted) return res.status(403).json({ success: false, message: "Access denied" });
    const { status } = req.body;
    if (status && !["todo", "in-progress", "completed"].includes(status)) return res.status(400).json({ success: false, message: "Invalid task status" });
    if (status) task.status = status;
    await task.save();
    res.json({ success: true, task });
  } catch (err) { next(err); }
}
