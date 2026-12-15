const userCharacterService = require("../services/userCharacter.service");

async function create(req, res) {

  try {
    const { name } = req.body;
    const userId = req.session.userId; 
    const userCharacter = await userCharacterService.createUserCharacter(userId, name);

    res.json({
      success: true,
      userCharacter,
      message: "User character created successfully"
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}

async function getOne(req, res) {

  try {
    const { id } = req.params; //const name need to match the name in the route, which is id in this case
    const userCharacter = await userCharacterService.getUserCharacter(id);

    res.json({
      success: true,
      userCharacter,
      message: "User character retrieved successfully"
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}

async function getMe(req, res) {

  try {
    const userId = req.session.userId;
    const userCharacter = await userCharacterService.getMyCharacter(userId);

    res.json({
      success: true,
      userCharacter,
      message: "Your character retrieved successfully"
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}

async function getAll(req, res) {

  try {
    const userCharacters = await userCharacterService.getAllUserCharacters();

    res.json({
      success: true,
      userCharacters,
      message: "All user characters retrieved successfully"
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}

async function getLeaderboard(req, res) {

  try {
    const leaderboard = await userCharacterService.getLeaderboard();

    res.json({
      success: true,
      leaderboard,
      message: "Leaderboard retrieved successfully"
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}


module.exports = {
  create,
  getOne,
  getMe,
  getAll,
  getLeaderboard
};