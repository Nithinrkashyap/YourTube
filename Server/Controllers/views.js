//& each time a users sees a video views must be incremented
import mongoose from "mongoose";
import videofile from "../Models/videofile.js";

export const viewscontroller = async (req, res) => {
  const { id: _id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(_id)) {
    res.status(404).send("Video unavilable...");
  }

  try {
    const files = await videofile.findById(_id);
    const Views = files.views;

    const updateview = await videofile.findByIdAndUpdate(_id, {
      $set: {
        views: Views + 1,
      },
    });

    //it sends via the Api caller
    res.status.json(updateview);
  } catch (error) {
    res.status(400).json("error", error);
  }
};
