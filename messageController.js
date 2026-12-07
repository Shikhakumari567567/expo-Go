import Message from "../models/Message.js";
import Project from "../models/Project.js";

async function canAccessProject(user, project) {
  return user.role === "admin" ||
    String(project.customer) === String(user._id) ||
    String(project.developer) === String(user._id);
}

export async function listMessages(req, res, next) {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    if (!(await canAccessProject(req.user, project))) return res.status(403).json({ success: false, message: "Access denied" });
    const messages = await Message.find({ project: project._id }).populate("sender", "name role").sort({ createdAt: 1 }).limit(200);
    res.json({ success: true, messages });
  } catch (err) { next(err); }
}

export async function createMessage(req, res, next) {
  try {
    const { projectId, message } = req.body;
    if (!message?.trim()) return res.status(400).json({ success: false, message: "Message is required" });
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    if (!(await canAccessProject(req.user, project))) return res.status(403).json({ success: false, message: "Access denied" });
    const saved = await Message.create({ project: projectId, sender: req.user._id, message: message.trim() });
    const populated = await saved.populate("sender", "name role");
    res.status(201).json({ success: true, message: populated });
  } catch (err) { next(err); }
}