const express = require("express");
const router = express.Router();

const controller = require("../controllers/workout.controller");
const authMiddleware = require("../middleware/auth.middleware");
const uploadWorkoutMiddleware = require("../middleware/workoutImage.middleware");

router.post("/create", authMiddleware, uploadWorkoutMiddleware.single("workoutImage"), controller.create);
router.delete("/delete/:id", authMiddleware, controller.deleteOne);

router.get("/all", authMiddleware, controller.getAll); //all user workouts
router.get("/get/:id", authMiddleware, controller.getOne); 

module.exports = router;