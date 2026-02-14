import React from "react";
import "./Showvideogrid.css";
import Showvideo from "../Showvideo/Showvideo.jsx";

function Showvideogrid({ vid }) {
  // const vid = [
  //   {
  //     _id: 1,
  //     video_src: vid,
  //     chanel: "wvjwenfj3njfwef",
  //     title: "video 1",
  //     uploader: "abc",
  //     description: "description of video 1",
  //   },

  //   {
  //     _id: 2,
  //     video_src: vid,
  //     chanel: "wvjwenfj3njfwef",
  //     title: "video 2",
  //     uploader: "abc",
  //     description: "description of video 2",
  //   },

  //   {
  //     _id: 3,
  //     video_src: vid,
  //     chanel: "wvjwenfj3njfwef",
  //     title: "video 3",
  //     uploader: "abc",
  //     description: "description of video 3",
  //   },

  //   {
  //     _id: 4,
  //     video_src: vid,
  //     chanel: "wvjwenfj3njfwef",
  //     title: "video 4",
  //     uploader: "abc",
  //     description: "description of video 4",
  //   },
  // ];

  return (
    <>
      <div className="Container_ShowVideoGrid">
        {vid.reverse().map((vi) => {
          return (
            <div key={vi._id} className="video_box_app">
              <Showvideo vid={vi} />
            </div>
          );
        })}
        ;
      </div>
    </>
  );
}

export default Showvideogrid;
