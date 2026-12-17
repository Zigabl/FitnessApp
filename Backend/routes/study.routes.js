const express = require("express");
const router = express.Router();

const controller = require("../controllers/study.controller");
const authMiddleware = require("../middleware/auth.middleware");
const uploadStudyMiddleware = require("../middleware/studyImage.middleware");

router.post("/create", authMiddleware, uploadStudyMiddleware.single("studyImage"), controller.create);
router.delete("/delete/:id", authMiddleware, controller.deleteOne);

router.get("/all", authMiddleware, controller.getAll); //all user studies
router.get("/get/:id", authMiddleware, controller.getOne); 

module.exports = router;