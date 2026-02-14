import videofile from "../Models/videofile.js";

export const uploadvideo = async (req, res) => {
  if (req.file === undefined) {
    res.status(404).json({ message: "Please upload mp4 file only" });
  } else {
    try {
      //* THIS will update the document in Collections in mongoDb
      const file = new videofile({
        videotitle: req.body.title,
        filename: req.file.originalname,
        filepath: req.file.path,
        filetype: req.file.mimetype,
        filesize: req.file.size,
        videochanel: req.body.chanel,
        uploader: req.body.uploader,
      });

      //permanently saves the file to the db
      await file.save();
      res.status(200).send("File uploaded successfully");
    } catch (error) {
      res.status(404).json(error.message);
      return;
    }
  }
};

export const getallvideos = async (req, res) => {
  try {
    //* retrives all videos from collection
    const files = await videofile.find();
    res.status(200).json(files);
  } catch (error) {
    res.status(404).json(error.message);
    return;
  }
};
