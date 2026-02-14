import React, { useState } from "react";
import "./Createeditchannel.css";
import { useSelector } from "react-redux";
import { updatechaneldata } from "../../action/channeluser";
import { useDispatch } from "react-redux";
import { login } from "../../action/auth";
function Createeditchannel({ seteditcreatechannelbtn }) {
  // const currentuser = {
  //   result: {
  //     _id: 1,
  //     name: "nithin",
  //     email: "nithin123@gmail.com",
  //     joinedon: "222-07-134",
  //   },
  // };
  const dispatch = useDispatch();

  const currentuser = useSelector((state) => state.currentuserreducer);

  const [name, setname] = useState(currentuser?.result?.name);
  const [desc, setdesc] = useState(currentuser?.result?.desc);

  const handlesubmit = () => {
    if (!name) {
      alert("Please enter the name");
    } else if (!desc) {
      alert("please enter the description");
    } else {
      //* it gets updated in state
      dispatch(
        updatechaneldata(currentuser?.result._id, { name: name, desc: desc })
      );
      //* it has given all the credenials for updating the channel through dispatch so set editcreatechannelbtn as false
      seteditcreatechannelbtn(false);

      //updated value gets updated in local storage

      setTimeout(() => {
        dispatch(login({ email: currentuser?.result.email }));
      }, 5000);
    }
  };

  return (
    <div className="container_CreateEditChanel">
      <input
        type="submit"
        name="text"
        value={"X"}
        className="ibtn_x"
        onClick={() => {
          seteditcreatechannelbtn(false);
        }}
      />
      <div className="container2_CreateEditChanel">
        <h1>
          {currentuser?.result?.name ? <>Edit</> : <> Create</>} Your Channel
        </h1>
        <input
          type="text"
          placeholder="Enter Your/Chanel Name"
          name="text"
          onChange={(e) => setname(e.target.value)}
          value={name}
          className="ibox"
        />
        <textarea
          type="text"
          rows={15}
          placeholder="Enter Chanel Description"
          className="ibox"
          onChange={(e) => setdesc(e.target.value)}
          value={desc}
          id=""
        ></textarea>
        <input
          type="submit"
          value={"submit"}
          className="ibtn"
          onClick={handlesubmit}
        />
      </div>
    </div>
  );
}

export default Createeditchannel;
