import { useContext, useState } from "react";
import "./comments.scss";
import { AuthContext } from "../../context/authContext";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { makeRequest } from "../../axios.js";
import moment from "moment";


const Comments = ( {postId} ) => {
  const { currentUser } = useContext(AuthContext);

  const [desc, setDesc] = useState("");

  const { isPending, error, data } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => makeRequest.get("/comments?postId="+postId).then((r) => r.data),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newComment) => makeRequest.post("/comments", newComment),
    onSuccess: () => {
      setDesc("");
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
    },
  });

  const handleClick = (e) => {
    e.preventDefault();
    if (!desc.trim()) return;
    mutation.mutate({ desc, postId });
  };

  return (
    <div className="comments">
      <div className="write">
        <img src={currentUser.profilePic} alt="" />
        <input type="text" placeholder="write a comment" 
        value={desc} onChange={(e) => setDesc(e.target.value)}/>
        <button onClick={handleClick} disabled={mutation.isPending}>Send</button>
      </div>
      {error 
      ? 'Something went wrong!' :
      isPending ? 'loading' 
      : data.map((comment) => (
        <div className="comment">
          <img src={comment.profilePic} alt="" />
          <div className="info">
            <span>{comment.name}</span>
            <p>{comment.desc}</p>
          </div>
          <span className="date">{moment(comment.createdAt).fromNow()}</span>
        </div>
      ))}
    </div>
  );
};

export default Comments;
