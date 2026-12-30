const mongoose = require("mongoose");
const Job = require("../models/Job");

const createJob = async (req, res, next) => {
  try {
    const { title, description, company, location, type, salary } = req.body;

    if (!title || !description || !company) {
      return res
        .status(400)
        .json({ message: "Please enter the all required fields" });
    }

    const job = await Job.create({
      title,
      description,
      company,
      location,
      type,
      salary,
      postedBy: req.user.id,
    });

    res.status(201).json({ message: "Job created successfully", job });
  } catch (error) {
    next(error);
  }
};

const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ isActive: true });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

const getJob = async (req, res, next) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job Id",
      });
    }
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "No job exist by this id",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createJob, getAllJobs, getJob };
