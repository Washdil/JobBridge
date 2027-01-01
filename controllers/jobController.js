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
    const { search, type, location, page = 1, limit = 10 } = req.query;

    const filter = { isActive: true };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }

    if (type) {
      filter.type = type;
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Job.countDocuments(filter);
    const jobs = await Job.find(filter)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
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

const updateJob = async (req, res, next) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job Id",
      });
    }
    const { title, description, company, location, type, salary } = req.body;

    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (company !== undefined) updateData.company = company;
    if (location !== undefined) updateData.location = location;
    if (type !== undefined) updateData.type = type;
    if (salary !== undefined) updateData.salary = salary;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide fields to update",
      });
    }

    const job = await Job.findOneAndUpdate(
      {
        _id: jobId,
        postedBy: req.user.id,
      },
      updateData,
      { new: true, runValidators: true },
    );

    if (!job) {
      return res.status(404).json({ success: false, message: "No Job found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Job updated successfully", job });
  } catch (error) {
    next(error);
  }
};

const deleteJob = async (req, res, next) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job Id",
      });
    }

    const deletedJob = await Job.findOneAndDelete({
      _id: jobId,
      postedBy: req.user.id,
    });

    if (!deletedJob) {
      return res
        .status(404)
        .json({ success: false, message: "No such job exist" });
    }

    res
      .status(200)
      .json({ success: true, message: "Job deleted Successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createJob, getAllJobs, getJob, updateJob, deleteJob };
