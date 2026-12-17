const studyService= require("../services/study.service");

async function create(req, res) {

  try {
    const { title, durationHours, notes} = JSON.parse(req.body.study); //{} are used for deconstructing the object, so we can get the values directly from the body instead of using req.body.title                                        
    const imagePath = req.file ? req.file.path : null;                  //had to add JSON.parse so it can read from form-data (postman) -> needed so we can send files and text data in the same request
    const userId = req.session.userId;
    const study = await studyService.createStudy(userId, title, durationHours, notes, imagePath);

    res.json({
      success: true,
      study,
      message: "Study created successfully"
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
    const { userId } = req.session;
    const userStudies = await studyService.getAllUserStudies(userId);

    res.json({
      success: true,
      studies: userStudies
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
    const { id } = req.params; 
    const study = await studyService.getStudy(id);

    res.json({
      success: true,
      study
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}

async function deleteOne(req, res) {

  try {
    const { id } = req.params; 
    const study = await studyService.deleteStudy(id);

    res.json({
      success: true,
      study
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
  getAll,     
  getOne,
  deleteOne
};