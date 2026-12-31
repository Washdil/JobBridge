const express = require("express");
const protected = require("../middleware/auth");
const {
  createJob,
  getAllJobs,
  getJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const router = express.Router();

router.post("/", protected, createJob);
router.get("/", getAllJobs);
router.get("/:id", getJob);
router.patch("/:id", protected, updateJob);
router.delete("/:id", protected, deleteJob);

module.exports = router;
