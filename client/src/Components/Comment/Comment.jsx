import React, { useState } from "react";
import "./Comment.css";
import Displaycommment from "./Displaycommment";
import { useSelector, useDispatch } from "react-redux";
import { postcomment } from "../../action/comment";

function Comment({ videoid }) {
  const dispatch = useDispatch();

  const [commenttext, setcommenttext] = useState("");

  // const currentuser = 1;

  const currentuser = useSelector((state) => state.currentuserreducer);

  const commentlist = useSelector((state) => state.commentreduce);
  console.log(commentlist);

  // const commentlist = [
  //   {
  //     _id: 1,
  //     commentbody: "hello",
  //     usercommented: "ABC",
  //   },
  //   {
  //     _id: 2,
  //     commentbody: "hello2",
  //     usercommented: "Abc2",
  //   },
  // ];

  const handleonsubmit = (e) => {
    e.preventDefault();
    if (currentuser) {
      if (!commenttext) {
        alert("please type your comment!!");
      } else {
        dispatch(
          postcomment({
            videoid: videoid,
            userid: currentuser?.result._id,
            commentbody: commenttext,
            usercommented: currentuser.result.name,
          })
        );

        setcommenttext("");
      }
    } else {
      alert("Please login to comment");
    }
  };
  return (
    <>
      <form
        className="comments_sub_form_comments"
        onSubmit={(e) => handleonsubmit(e)}
      >
        <input
          type="text"
          placeholder="add comment..."
          onChange={(e) => {
            setcommenttext(e.target.value);
          }}
          value={commenttext}
          className="comment_ibox"
        />
        <input type="submit" value="add" className="comment_add_btn_comments" />
      </form>
      <div className="display_comment_container">
        {commentlist?.data
          .filter((q) => videoid === q.videoid)
          .reverse()
          .map((m) => {
            return (
              <>
                <Displaycommment
                  cid={m._id}
                  userid={m.userid}
                  commentbody={m.commentbody}
                  commenton={m.commenton}
                  usercommented={m.usercommented}
                />
              </>
            );
          })}
      </div>
    </>
  );
}

export default Comment;
