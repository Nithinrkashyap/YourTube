import React, { useEffect, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import {
  AiFillDislike,
  AiFillLike,
  AiOutlineDislike,
  AiOutlineLike,
} from "react-icons/ai";
import { MdPlaylistAddCheck } from "react-icons/md";
import {
  RiHeartAddFill,
  RiPlayListAddFill,
  RiShareForwardLine,
} from "react-icons/ri";
import "./Likewatchlatersavebtn.css";
import { useSelector, useDispatch } from "react-redux";
import { likevideo } from "../../action/video";
import {} from "../../action/likedvideo";
import { addtolikedvideo, deletelikedvideo } from "../../action/likedvideo";
import { addtowatchlater, deletewatchlater } from "../../action/watchlater";
function Likewatchlatersavebtns({ vv, vid }) {
  const dispatch = useDispatch();
  const [savevideo, setsavevideo] = useState(false);
  const [likebtn, setlikebtn] = useState(false);
  const [dislikebtn, setdislikebtn] = useState(false);

  // const currentuser = {
  //   result: {
  //     _id: 1,
  //     name: "nithin",
  //     email: "nithin123@gmail.com",
  //     joinedon: "222-07-134",
  //   },
  // };

  const currentuser = useSelector((state) => state.currentuserreducer);
  const likevideolist = useSelector((state) => state.likevideoreducer);
  const watchlaterlist = useSelector((state) => state.watchlaterreducer);
  useEffect(() => {
    likevideolist?.data
      .filter((q) => q.videoid === vid && q.viewer === currentuser?.result._id)
      .map((m) => setlikebtn(true));

    watchlaterlist?.data
      .filter((q) => q.videoid === vid && q.viewer === currentuser?.result._id)
      .map((m) => setsavevideo(true));
  }, []);

  const togglesavevideo = () => {
    if (currentuser) {
      if (savevideo) {
        setsavevideo(false);
        dispatch(
          deletewatchlater({ videoid: vid, viewer: currentuser?.result?._id })
        );
      } else {
        setsavevideo(true);
        dispatch(
          addtowatchlater({ videoid: vid, viewer: currentuser?.result?._id })
        );
      }
    } else {
      alert("please login to save video");
    }
  };

  const togglelikevideo = (e, lk) => {
    if (currentuser) {
      if (likebtn) {
        setlikebtn(false);
        dispatch(likevideo({ id: vid, Like: lk - 1 }));
        //*if u remove the like u have to remove the video from likedvideo list
        dispatch(
          deletelikedvideo({ videoid: vid, viewer: currentuser?.result?._id })
        );
      } else {
        setlikebtn(true);
        dispatch(likevideo({ id: vid, Like: lk + 1 }));
        dispatch(
          addtolikedvideo({ videoid: vid, viewer: currentuser?.result?.id })
        );
        setdislikebtn(false);
      }
    } else {
      alert("please login to like video");
    }
  };

  const toggledislikevideo = (e, lk) => {
    if (currentuser) {
      if (dislikebtn) {
        setdislikebtn(false);
      } else {
        setdislikebtn(true);
        //*if likebtn is not filled donot decrease the like othrewise decrease the like
        if (likebtn) {
          dispatch(likevideo({ id: vid, Like: lk - 1 }));
          dispatch(
            deletelikedvideo({ videoid: vid, viewer: currentuser?.result?._id })
          );
        }

        setlikebtn(false);
      }
    } else {
      alert("please login to dislike video");
    }
  };

  return (
    <>
      <div className="btns_cont_videoPage">
        <div className="btn_VideoPage">
          <BsThreeDots />
        </div>
        <div className="btn_VideoPage">
          <div
            className="like_videoPage"
            onclick={() => togglelikevideo(e, vv.Like)}
          >
            {likebtn ? (
              <>
                <AiFillLike size={22} className="btns_videoPage" />
              </>
            ) : (
              <>
                <AiOutlineLike size={22} className="btns_videoPage" />
              </>
            )}
            <b>{vv.Like}</b>
          </div>
          <div
            className="like_videoPage"
            onclick={() => toggledislikevideo(e, vv.Like)}
          >
            {dislikebtn ? (
              <>
                <AiFillDislike size={22} className="btns_videoPage" />
              </>
            ) : (
              <>
                <AiOutlineDislike size={22} className="btns_videoPage" />
              </>
            )}
            <b>DISLIKE</b>
          </div>
          <div className="like_videoPage" onclick={() => togglesavevideo()}>
            {savevideo ? (
              <>
                <MdPlaylistAddCheck size={22} className="btns_videoPage" />
                <b>Saved</b>
              </>
            ) : (
              <>
                <RiPlayListAddFill size={22} className="btns_videoPage" />
                <b>Save</b>
              </>
            )}
          </div>
          <div className="like_videoPage">
            <>
              <RiHeartAddFill size={22} className="btns_videoPage" />
              <b>Thanks</b>
            </>
          </div>
          <div className="like_videoPage">
            <>
              <RiShareForwardLine size={22} className="btns_videoPage" />
              <b>Share</b>
            </>
          </div>
        </div>
      </div>
    </>
  );
}

export default Likewatchlatersavebtns;
