const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Job Title is required"],
    trim: true,
  },

  description: {
    type: String,
    required: [true, "Job Description is required"],
  },
  company: {
    type: String,
    requierd: true,
  },
  location: {
    type: String,
  },
  type: {
    type: String,
    enum: ["full-time", "part-time", "remote", "contract"],
  },
  salary: {
    type: Number,
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Job", jobSchema);
