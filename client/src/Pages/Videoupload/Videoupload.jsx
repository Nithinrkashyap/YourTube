import React, { useState } from "react";
import "./Videoupload.css";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import { useSelector, useDispatch } from "react-redux";
import { uploadvideo } from "../../action/video";

function Videoupload({ setvideouploadpage }) {
  // for uploading any video we have to give title, videofile ,progress

  const [title, settitle] = useState("");
  const [videofile, setvideofile] = useState("");
  const [progress, setprogress] = useState(0);

  // const currentuser = {
  //   result: {
  //     _id: 1,
  //     name: "nithin",
  //     email: "nithin123@gmail.com",
  //     joinedon: "222-07-134",
  //   },
  // };
  const currentuser = useSelector((state) => state.currentuserreducer);

  const dispatch = useDispatch();
  //* Upload progress in %
  //& loaded is nos of bytes has been uploaded
  //~ total means total nos of bytes to be uploaded
  //! onUploadProgress is an inbuilt used in axios

  const fileoption = {
    onUploadProgress: (progressEvent) => {
      const { loaded, total } = progressEvent;
      //!convert into KB
      const percentage = Math.floor(((loaded / 1000) * 100) / (total / 1000));
      setprogress(percentage);
      if (percentage === 100) {
        //when percentage is 100% make a 3 sec wait
        setTimeout(() => {}, 3000);
        setvideouploadpage(false);
      }
    },
  };

  const handlesetvideofile = (e) => {
    setvideofile(e.target.files[0]);
  };

  const uploadvideofile = () => {
    if (!title) {
      alert("plez enter the title");
    } else if (!videofile) alert("plz enter the video");
    else if (videofile.size > 1000000)
      alert(" plz enetr the video less than 1kb");
    //file,channel,title,uploader
    const filedata = new FormData();

    filedata.append("file", videofile);
    filedata.append("channel", currentuser?.result?._id);
    filedata.append("title", title);
    filedata.append("uploader", currentuser?.result?.name);

    dispatch(uploadvideo({ filedata: filedata, fileoption: fileoption }));
  };

  return (
    <div className="container_VidUpload">
      <input
        type="submit"
        name="text"
        value={"X"}
        className="ibtn_x"
        onClick={setvideouploadpage(false)}
      />
      <div className="container2_VidUpload">
        <div className="ibox_div_vidupload">
          <input
            type="text"
            maxLength={30}
            placeholder="Enter title of your video"
            onChange={(e) => settitle(e.target.value)}
            value={title}
            className="ibox_vidupload"
          />
          <label htmlFor="file" className="ibox_cidupload btn_vidUpload">
            <input
              type="file"
              name="file"
              style={{ fontSize: "1rem" }}
              onChange={(e) => {
                handlesetvideofile(e);
              }}
              className="ibox_vidupload"
            />
          </label>
        </div>
        <div className="ibox_div_vidupload">
          <input
            type="submit"
            value={"Upload"}
            onClick={(e) => uploadvideofile()}
            className="ibox_vidupload btn_vidUpload"
          />
          <div className="loader ibox_div_vidupload">
            <CircularProgressbar
              value={progress}
              text={`${progress}`}
              styles={buildStyles({
                rotation: 0.25,
                strokeLinecap: "butt",
                textSize: "20px",
                pathTransitionDuration: 0.5,
                pathColor: `rgba(255,255,255,${progress / 100})`,
                textColor: "#f88",
                trailColor: "#adff2f",
                backgroundColor: "#3e98c7",
              })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Videoupload;
