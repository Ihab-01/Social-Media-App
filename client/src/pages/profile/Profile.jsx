import "./profile.scss";
import FacebookTwoToneIcon from "@mui/icons-material/FacebookTwoTone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import TwitterIcon from "@mui/icons-material/Twitter";
import PlaceIcon from "@mui/icons-material/Place";
import LanguageIcon from "@mui/icons-material/Language";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Posts from "../../components/posts/Posts";
import { useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import { makeRequest } from "../../axios.js";
import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/authContext.js";

const Profile = () => {

  const { currentUser } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const userId = useLocation().pathname.split('/')[2];

  const { isPending, error, data } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => makeRequest.get("/users/find/" + userId).then((res) => res.data),
  });

  const { data: relationshipData } = useQuery({
    queryKey: ["relationship", userId],
    queryFn: () =>
      makeRequest.get("/relationships?followedUserId=" + userId).then((res) => res.data),
  });

  const followMutation = useMutation({
    mutationFn: (following) =>
      following
        ? makeRequest.delete("/relationships?userId=" + userId)
        : makeRequest.post("/relationships", { userId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["relationship", userId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleFollow = () => {
    followMutation.mutate(relationshipData?.includes(currentUser.id));
  };

  if (isPending) return <div className="profile">loading</div>;
  if (error) return <div className="profile">Something went wrong!</div>;

  return (
    <div className="profile">
      <div className="images">
        <img
          src={data.coverPic}
          alt=""
          className="cover"
        />
        <img
          src={data.profilePic}
          alt=""
          className="profilePic"
        />
      </div>
      <div className="profileContainer">
        <div className="uInfo">
          <div className="left">
            <a href="http://facebook.com">
              <FacebookTwoToneIcon fontSize="medium" />
            </a>
            <a href="http://facebook.com">
              <InstagramIcon fontSize="medium" />
            </a>
            <a href="http://facebook.com">
              <TwitterIcon fontSize="medium" />
            </a>
            <a href="http://facebook.com">
              <LinkedInIcon fontSize="medium" />
            </a>
            <a href="http://facebook.com">
              <PinterestIcon fontSize="medium" />
            </a>
          </div>
          <div className="center">
            <span>{data.name}</span>
            <div className="info">
              <div className="item">
                <PlaceIcon />
                <span>{data.city || 'USA'}</span>
              </div>
              <div className="item">
                <LanguageIcon />
                <span>{data.website || 'sai.dev'}</span>
              </div>
            </div>
            {userId == currentUser.id ? (
              <button>update</button>
            ) : (
              <button onClick={handleFollow} disabled={followMutation.isPending}>
                {relationshipData?.includes(currentUser.id) ? "following" : "follow"}
              </button>
            )}
          </div>
          <div className="right">
            <EmailOutlinedIcon />
            <MoreVertIcon />
          </div>
        </div>
      <Posts userId={userId}/>
      </div>
    </div>
  );
};

export default Profile;
