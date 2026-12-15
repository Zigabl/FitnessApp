const express = require("express");
const router = express.Router();

const controller = require("../controllers/userCharacter.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post("/create", authMiddleware, controller.create); 

router.get("/get/:id", controller.getOne);
router.get("/get-me", authMiddleware, controller.getMe);
router.get("/get-all", authMiddleware, controller.getAll);
router.get("/get-leaderboard", authMiddleware, controller.getLeaderboard);

module.exports = router;