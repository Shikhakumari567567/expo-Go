import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 5000 },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  developer: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", default: null },
  status: {
    type: String,
    enum: ["requested", "approved", "in-progress", "review", "completed", "rejected"],
    default: "requested"
  },
  progress: { type: Number, min: 0, max: 100, default: 0 },
  deadline: { type: Date, default: null },
  budget: { type: Number, min: 0, default: null }
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
