import { combineReducers } from "redux";
import authReducer from "./auth";
import currentuserreducer from "./currentuser";
import chanelreducer from "./channel.js";
import videoreducer from "./video.js";
import commentreducer from "./comment.js";
import historyreducer from "./history";
import likedvideoreducer from "./likedvideo";
import watchlaterreducer from "./watchlater";
export default combineReducers({
  authReducer,
  currentuserreducer,
  chanelreducer,
  videoreducer,
  commentreducer,
  historyreducer,
  likedvideoreducer,
  watchlaterreducer,
});
