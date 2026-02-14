import "./App.css";
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Allroutes from "../src/Allroutes";
import Drawersliderbar from "../src/Components/Leftsidebar/Drawersliderbar.jsx";
import Createeditchannel from "./Pages/Channel/Createeditchannel.jsx";
import Videoupload from "./Pages/Videoupload/Videoupload.jsx";
import { useDispatch } from "react-redux";
import { fetchallchannel } from "./action/channeluser.js";
import { getallvideo } from "./action/video.js";
import { getallcomment } from "./action/comment.js";
import { getallhistory } from "./action/history";
import { getalllikedvideo } from "./action/likedvideo";
import { getallwatchlater } from "./action/watchlater";
function App() {
  const [toggledrawersliderbar, settoggledrawersliderbar] = useState({
    display: "none",
  });

  const dispatch = useDispatch();

  //& when the component gets mounted we want to show all the channels
  useEffect(() => {
    dispatch(fetchallchannel());
    dispatch(getallvideo());
    dispatch(getallcomment());
    dispatch(getallhistory());
    dispatch(getalllikedvideo());
    dispatch(getallwatchlater());
  }, [dispatch]);

  const toggledrawer = () => {
    console.log("Event toggledrwaer() got triggered");
    if (toggledrawersliderbar.display === "none") {
      settoggledrawersliderbar({
        display: "flex",
      });
    } else {
      settoggledrawersliderbar({
        display: "none",
      });
    }
  };

  console.log("toggledrawer :", toggledrawer);

  const [editcreatechanelbtn, seteditcreatechanelbtn] = useState(false);
  const [videouploadpage, setvideouploadpage] = useState(false);

  return (
    <>
      <Router>
        {videouploadpage && (
          <Videoupload setvideouploadpage={setvideouploadpage} />
        )}

        {editcreatechanelbtn && (
          <Createeditchannel seteditcreatechannelbtn={seteditcreatechanelbtn} />
        )}

        {/* passing the callback ()=>{} for toggledrawer */}
        <Navbar
          seteditcreatechanelbtn={seteditcreatechanelbtn}
          toggledrawer={toggledrawer}
        />
        <Drawersliderbar
          toggledrawer={toggledrawer}
          toggledrawersliderbar={toggledrawersliderbar}
        />
        <Allroutes
          seteditcreatechanelbtn={seteditcreatechanelbtn}
          setvideouploadpage={setvideouploadpage}
        />
      </Router>
    </>
  );
}

export default App;
