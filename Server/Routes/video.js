import express from "express";
import { likevideocontroller } from "../Controllers/like.js";
import { viewscontroller } from "../Controllers/views.js";
import { uploadvideo, getallvideos } from "../Controllers/video.js";
import {
  historycontroller,
  deletehistory,
  getallhistorycontroller,
} from "../Controllers/History.js";
import {
  watchlatercontroller,
  getallwatchlatervontroller,
  deletewatchlater,
} from "../Controllers/watchlater.js";
import {
  likedvideocontroller,
  getalllikedvideo,
  deletelikedvideo,
} from "../Controllers/likedvideo.js";
import upload from "../Helper/filehelper.js";
import auth from "../Middleware/auth.js";

const routes = express.Router();

//* upload.single("file") were file inside single is a filed name of a form data it only takes single file we can't upload multiple files
//! we are using middleware for upload video for only autenticated users must only upload video
routes.post("/uploadvideo", auth, upload.single("file"), uploadvideo);
routes.get("/getvideos", getallvideos);

routes.patch("/like/:id", auth, likevideocontroller);
routes.patch("/view/:id", viewscontroller);

routes.post("/history", auth, historycontroller);
routes.get("/getallhistory", getallhistorycontroller);
routes.delete("/deletehistory/:userid", auth, deletehistory);

routes.post("/watchlater", auth, watchlatercontroller);
routes.get("/getallwatchlater", getallwatchlatervontroller);
routes.delete("/deletewatchlater/:videoid/:viewer", auth, deletewatchlater);

routes.post("/likevideo", auth, likedvideocontroller);
routes.get("/getalllikevide", getalllikedvideo);
routes.delete("/deletelikevideo/:videoid/:viewer", auth, deletelikedvideo);
export default routes;
