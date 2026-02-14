import axios from "axios";
const API = axios.create({ baseURL: `https://localhost:5000/` });

//Ensures that every request sent to the server includes the user's authentication token.
//Many APIs require a valid token to access certain resources (e.g., user profile, posts, settings).
//Instead of manually adding the authorization header in every request, this interceptor does it automatically.
API.interceptors.request.use((req) => {
  if (localStorage.getItem("Profile")) {
    req.headers.Authorization = `Bearer ${
      JSON.parse(localStorage.getItem("Profile")).token
    }`;
  }

  return req;
});

//^ user api's
//& when we make a request axios interpreter gets triggered
export const login = (authdata) => API.post("/user/login", authdata);
export const updatechanneldata = (id, updatedata) =>
  API.patch(`/user/update/${id}`, updatedata);

export const fetchallchannel = () => API.get("/user/getallchannel");

//~ video api's
export const uploadvideo = (filedata, fileoption) =>
  API.post("/video/uploadvideo", filedata, fileoption);

export const getvideos = () => API.get("/video/getvideos");

//{Like} means {"Like" : Like}
export const likevideo = (id, Like) =>
  API.patch(`/video/likevideo/${id}`, { Like });

export const viewsvideo = (id) => API.patch(`/video/viewsvideo/${id}`);

//^ comment api's

export const postcomment = (commentdata) =>
  API.post(`/comment/post`, commentdata);

export const deletecomment = (id) => API.delete(`/comment/delete/${id}`);

export const editcomment = (id, commentbody) =>
  API.patch(`/comment/edit/${id}`, commentbody);

export const getallcomment = () => API.get(`/comment/get`);

//* history api's
export const addtohistory = (historydata) =>
  API.post("/video/history", historydata);
export const getallhistory = () => API.get("/video/getallhistory");
export const deletehistory = (userid) =>
  API.delete(`/video/deletehistory/${userid}`);

//* likevideo api's
export const addtolikevideo = (likedvideodata) =>
  API.post("/video/likevideo", likedvideodata);
export const getalllikedvideo = () => API.get("/video/getalllikevide");
export const deletelikedvideo = (videoid, viewer) =>
  API.delete(`/video/deletelikevideo/${videoid}/${viewer}`);

//* watchlater api's
export const addtowatchlater = (watchlaterdata) =>
  API.post("/video/watchlater", watchlaterdata);
export const getallwatchlater = () => API.get("/video/getallwatchlater");
export const deletewatchlater = (videoid, viewer) =>
  API.delete(`/video/deletewatchlater/${videoid}/${viewer}`);
