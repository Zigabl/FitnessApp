const studies = require("../models/study");
const characterStats = require("../logic/characterStats");
const fs = require("fs/promises");
const path = require("path");

async function createStudy(userId, title, durationHours, notes, imagePath) {

    if (!userId || !title || !durationHours) {
    throw new Error("User ID, title, and duration are required");
    }

    const study = new studies({ userId, title, durationHours, notes, imagePath });

    await characterStats.buffCharacterIntelligence(userId, durationHours);

    await study.save();

    return study;
 
}

async function getAllUserStudies(userId) {

  if (!userId) {
    throw new Error("User ID is required");
  } 

  return await studies.find({ userId });
 
}

async function getStudy(id) {

  if (!id) {
    throw new Error("ID is required");
  }

  const study = await studies.findById(id);

  if (!study) {
    throw new Error("Study not found");
  }

  return study;
}

async function deleteStudy(id) {

  if (!id) {
    throw new Error("ID is required");
  }

  const study = await studies.findById(id);

  if (!study) {
    throw new Error("Study not found");
  }

  if (study.imagePath) {

    const imagePath = path.resolve(study.imagePath);

    try {
      await fs.unlink(imagePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
  }

  await study.deleteOne();

  return study;
}

module.exports = {
  createStudy,
  getAllUserStudies,
  getStudy,
  deleteStudy
};