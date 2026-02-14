import React from "react";
import "./Yourvideo.css";
import vid from "../../Component/Video/vid.mp4";
import Showvideogrid from "../../Component/Showvideogrid/Showvideogrid";
import Leftsidebar from "../../Component/Leftsidebar/Leftsidebar";
import { useSelector, useDispatch } from "react-redux";

function Yourvideo() {
  // const currentuser = 1;

  const currentuser = useSelector((state) => state.currentuserreducer);

  // const yourvideolist = [
  //   {
  //     _id: 1,
  //     video_src: vid,
  //     chanel: "wvjwenfj3njfwef",
  //     title: "video 1",
  //     uploader: "abc",
  //     description: "description of video 1",
  //   },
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
  //];
  const yourvideolist = useSelector((s) => s.videoreducer)
    ?.data?.filter((q) => q.videochanel === currentuser?.result._id)
    .reverse();
  return (
    <div className="container_Pages_App">
      <Leftsidebar />
      <div className="container2_Pages_App">
        <div className="container_yourvideo">
          <h1>Your Video</h1>
          {currentuser ? (
            <>
              <Showvideogrid vid={yourvideolist} />
            </>
          ) : (
            <>Please login to see your uploaded video</>
          )}
        </div>
      </div>
    </div>
  );
}

export default Yourvideo;
