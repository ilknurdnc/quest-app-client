import { useState } from "react";
import { fetchCommentsByPostId } from "../../api/api";
import Tooltip from "@mui/material/Tooltip";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Typography,
  Collapse
} from "@mui/material";
import { lightBlue } from "@mui/material/colors";

import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import CommentIcon from "@mui/icons-material/Comment";
import MoreVertIcon from "@mui/icons-material/MoreVert";

function Posts({ title, text, user, createdAt, postId }) {
  const [expanded, setExpanded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);

  const refreshComments = () => {
    fetchCommentsByPostId(postId)
      .then(data => {
        console.log("COMMENTS RESPONSE:", data); 
        setComments(data.content);               
      })
      .catch(err => console.error(err));
  };

  const handleExpand = () => {
    const newExpanded = !expanded;
    setExpanded(newExpanded);

    if (newExpanded) {
      refreshComments();
    }
  };

  return (
    <Card
      sx={{
        maxWidth: 600,
        mx: "auto",
        width: "100%",
        borderRadius: 3,
        boxShadow: 2
      }}
    >
      <CardHeader
        avatar={
          <Tooltip
            title={<strong>{user?.userName || "Unknown User"}</strong>}
            arrow
          >
            <Avatar sx={{ bgcolor: lightBlue[500] }}>
              {user?.userName?.charAt(0)?.toUpperCase() || "U"}
            </Avatar>
          </Tooltip>
        }
        action={
          <IconButton>
            <MoreVertIcon />
          </IconButton>
        }
        title={title}
        subheader={
          createdAt ? new Date(createdAt).toLocaleDateString() : null
        }
      />

      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {text}
        </Typography>
      </CardContent>

      <CardActions disableSpacing>
        <IconButton onClick={() => setLiked(!liked)}>
          <FavoriteIcon sx={{ color: liked ? "red" : "inherit" }} />
        </IconButton>

        <IconButton>
          <ShareIcon />
        </IconButton>

        <IconButton onClick={handleExpand} sx={{ marginLeft: "auto" }}>
          <CommentIcon />
        </IconButton>
      </CardActions>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          {comments.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Henüz yorum yok
            </Typography>
          ) : (
comments
  .filter(comment => comment != null)
  .map(comment => (              
              <Typography key={comment.id} variant="body2">
                {comment.text}
              </Typography>
            ))
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
}

export default Posts;