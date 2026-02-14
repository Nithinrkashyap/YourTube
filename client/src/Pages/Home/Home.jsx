import React from "react";
import "./Home.css";
import Leftsidebar from "../../Components/Leftsidebar/Leftsidebar";
import vid from "../../Components/video/vid.mp4";
import Showvideogrid from "../../Components/Showvideogrid/Showvideogrid";
import { useSelector } from "react-redux";

const Home = () => {
  const navlist = [
    "All",
    "Python",
    "Java",
    "C++",
    "Movies",
    "Science",
    "Animation",
    "Gaming",
    "Comedy",
  ];

  // const vids = [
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
  const vids = useSelector((state) => state.videoreducer)
    ?.data?.filter((q) => q)
    .reverse();

  return (
    <>
      <div className="container_Pages_App">
        <Leftsidebar />
        <div className="container2_Pages_App">
          <div className="navigation_Home">
            {navlist.map((m) => {
              return (
                <p key={m} className="btn_nav_home">
                  {m}
                </p>
              );
            })}
          </div>
          <Showvideogrid vid={vids} />
        </div>
      </div>
    </>
  );
};

export default Home;
