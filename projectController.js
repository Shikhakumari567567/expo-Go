import Project from "../models/Project.js";
import User from "../models/User.js";

export async function createProject(req, res, next) {
  try {
    const { title, description, service, deadline, budget } = req.body;
    if (!title || !description) return res.status(400).json({ success: false, message: "Title and description are required" });
    const project = await Project.create({
      title, description, service: service || null, deadline: deadline || null,
      budget: budget === "" || budget == null ? null : Number(budget),
      customer: req.user._id
    });
    res.status(201).json({ success: true, project });
  } catch (err) { next(err); }
}

export async function myProjects(req, res, next) {
  try {
    const filter = req.user.role === "customer"
      ? { customer: req.user._id }
      : req.user.role === "developer"
        ? { developer: req.user._id }
        : {};
    const projects = await Project.find(filter)
      .populate("customer", "name email")
      .populate("developer", "name email")
      .populate("service", "name")
      .sort({ createdAt: -1 });
    res.json({ success: true, projects });
  } catch (err) { next(err); }
}

export async function getProject(req, res, next) {
  try {
    const project = await Project.findById(req.params.id)
      .populate("customer", "name email")
      .populate("developer", "name email")
      .populate("service", "name");
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    const permitted = req.user.role === "admin" ||
      String(project.customer?._id) === String(req.user._id) ||
      String(project.developer?._id) === String(req.user._id);
    if (!permitted) return res.status(403).json({ success: false, message: "Access denied" });
    res.json({ success: true, project });
  } catch (err) { next(err); }
}

export async function updateProjectStatus(req, res, next) {
  try {
    const { status, progress, developerId } = req.body;
    const allowed = ["requested", "approved", "in-progress", "review", "completed", "rejected"];
    if (status && !allowed.includes(status)) return res.status(400).json({ success: false, message: "Invalid status" });

    const update = {};
    if (status) update.status = status;
    if (progress !== undefined) {
      const value = Number(progress);
      if (!Number.isFinite(value) || value < 0 || value > 100) return res.status(400).json({ success: false, message: "Progress must be between 0 and 100" });
      update.progress = value;
    }
    if (developerId) {
      const developer = await User.findOne({ _id: developerId, role: "developer", isActive: true });
      if (!developer) return res.status(400).json({ success: false, message: "Valid developer not found" });
      update.developer = developer._id;
    }
    const project = await Project.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    res.json({ success: true, project });
  } catch (err) { next(err); }
}
