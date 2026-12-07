import Service from "../models/Service.js";

export async function listServices(req, res, next) {
  try {
    const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, count: services.length, services });
  } catch (err) { next(err); }
}

export async function createService(req, res, next) {
  try {
    const { name, description, category, imageUrl } = req.body;
    if (!name || !description) return res.status(400).json({ success: false, message: "Name and description are required" });
    const service = await Service.create({ name, description, category, imageUrl });
    res.status(201).json({ success: true, service });
  } catch (err) { next(err); }
}