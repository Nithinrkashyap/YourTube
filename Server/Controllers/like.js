import mongoose from "mongoose";
import videofile from "../Models/videofile.js";

export const likevideocontroller = async (req, res) => {
  //*route is defined as /user/:id(123)
  //~ req.params
  //^{
  //^   id: '123'
  //^ }
  const { id: _id } = req.params;
  const { Like } = req.body;

  if (!mongoose.Types.ObjectId.isValid(_id)) {
    return res.status(404).send("Video unavailable...");
  }
  try {
    const updatelike = await videofile.findByIdAndUpdate(_id, {
      $set: { Like: Like },
    });
    res.status(200).json(updatelike);
  } catch (error) {
    res.status(400).json("error", error);
  }
};
