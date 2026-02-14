"use strict";
import multer from "multer";

//? In this we are configuring the videofile we have to store the uploaded
//! used for configuring the file storage it helps where to store the file and what name should be given to the file
const storage = multer.diskStorage({
  destination: (req, res, cb) => {
    //* no error occured null and which directory the video file should be uploaded

    cb(null, "uploads");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      new Date().toISOString().replace("/:/g", "-") + "-" + file.originalname
    );
  },
});

//& for type of file it should be video/mp4

const filefilter = (req, file, cb) => {
  if (file.mimetype == "video/mp4") {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

const upload = multer({ storage: storage, fileFilter: filefilter });

export default upload;
