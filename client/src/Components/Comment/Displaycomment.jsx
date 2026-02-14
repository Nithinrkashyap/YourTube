import React, { useState } from "react";
import "./Comment.css";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import { editcomment, deletecomment } from "../../action/comment";

function Displaycomment({
  cid,
  userid,
  commentbody,
  commenton,
  usercommented,
}) {
  const [edit, setedit] = useState(false);

  const [commentbody, setcommentbody] = useState("");
  const [commentid, setcommentid] = useState("");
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

  const handleonsubmit = (e) => {
    e.preventDefault();
    if (!commentbody) {
      alert("type your comment");
    } else {
      dispatch(editcomment({ id: commentid, commentbody: commentbody }));
      setcommentbody("");
    }
    setedit(false);
  };

  const handleedit = (commentid, commentbody) => {
    setedit(true);
    setcommentid(commentid);
    setcommentbody(commentbody);
  };

  const handledel = (id) => {
    dispatch(deletecomment(id));
  };

  return (
    <>
      {edit ? (
        <>
          <form
            className="comments_sub_form_commments"
            onSubmit={handleonsubmit}
          >
            <input
              type="text"
              placeholder="Edit comments.."
              onChange={(e) => setcommentbody(e.target.value)}
              value={commentbody}
              className="comment_ibox"
            />
            <input
              type="submit"
              value="change"
              className="comment_add_btn_comments"
            />
          </form>
        </>
      ) : (
        <p className="comment_body">{commentbody}</p>
      )}

      <p className="usercommented">
        {" "}
        - {usercommented} commented {moment(commenton).fromNow()}
      </p>

      {currentuser?.result._id === userid && (
        <p className="EditDel_DisplayCommendt">
          <i onClick={() => handleedit(commentid, commentbody)}>Edit</i>
          <i onClick={() => handledel(commentid)}>Delete</i>
        </p>
      )}
    </>
  );
}

export default Displaycomment;
