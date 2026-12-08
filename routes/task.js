const express = require("express");

const {
  createTask,
  getTask,
  deleteTask,
  getAllTaskStats,
  getRecentTasks,
  getTasksByStatus,
  getTasksByPriority,
  updateTaskStatus,
} = require("../controllers/taskController");

const { auth, authAdmin } = require("../middlewares/auth");

const router = express.Router();

router.post("/createTask", auth, authAdmin, createTask);
router.get("/getAllTasks", auth, getTask);
router.delete("/deleteTask", auth, authAdmin, deleteTask);
router.patch("/:id/status", auth, updateTaskStatus);
router.get("/getAllTaskStats", auth, getAllTaskStats);
router.get("/getRecentTasks", auth, getRecentTasks);
router.get("/status/:status", auth, getTasksByStatus);
router.get("/tasksByPriority", auth, getTasksByPriority);
module.exports = router;
