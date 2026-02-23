import { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Typography,
  Collapse,
  OutlinedInput,
  Snackbar,
  Alert,
  Button,
  Box
} from "@mui/material";
import { lightBlue } from "@mui/material/colors";
import { Link } from "react-router-dom";

import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import CommentIcon from "@mui/icons-material/Comment";

import { createPost } from "../../api/api";   

function PostsForm(props) {
  const { user, refreshPosts } = props;
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [liked, setLiked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  const savePost = () => {
    createPost({
      title: title,
      text: text,
      user: { id: user?.id || 1 }
    })
      .then(() => {
        setSuccessOpen(true);
        refreshPosts && refreshPosts();
      })
      .catch((err) => {
        console.error("Error saving post:", err);
      });
  };

  const handleSubmit = () => {
    if (!title.trim() && !text.trim()) return;

    savePost();
    setTitle("");
    setText("");
  };

  return (
    <>
<Card
  sx={{
    maxWidth: 600,
    width: "100%",      
    mx: "auto",        
    mb: 2,
    borderRadius: 3,
    boxShadow: 2,
    minHeight: 140,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between"
  }}
>
        <CardHeader
          avatar={
            <Link to={`/user/${user?.id}`}>
              <Avatar sx={{ bgcolor: lightBlue[500], cursor: "pointer" }}>
                {user?.userName?.charAt(0)?.toUpperCase() || "U"}
              </Avatar>
            </Link>
          }
          title={
  <OutlinedInput
  fullWidth
  placeholder="Post title..."
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  sx={{
    bgcolor: "#f7f8fa",
    borderRadius: 2.5,
    fontSize: 13.5,
    height: 38,             // ← biraz inceldi
    "& input": {
      padding: "8px 10px"   // ← daha zarif
    }
  }}
/>
          }
        />

        <CardContent>
        <OutlinedInput
  fullWidth
  multiline
  minRows={3}
  placeholder="What’s on your mind?"
  value={text}
  onChange={(e) => setText(e.target.value)}
  sx={{
    mt: 0.8,
    bgcolor: "#f7f8fa",
    borderRadius: 2.5,
    fontSize: 13.5,
    "& textarea": {
      padding: "8px 10px"
    }
  }}
/>
        </CardContent>

        <CardActions
          sx={{
            display: "flex",
            justifyContent: "space-between",
            px: 2
          }}
        >
          <Box>
            <IconButton onClick={() => setLiked(!liked)}>
              <FavoriteIcon sx={{ color: liked ? "red" : "inherit" }} />
            </IconButton>

            <IconButton>
              <ShareIcon />
            </IconButton>

            <IconButton onClick={() => setExpanded(!expanded)}>
              <CommentIcon />
            </IconButton>
          </Box>

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              borderRadius: 5,
              textTransform: "none",
              px: 2.5,
              py: 0.6,
              fontSize: 13
            }}
          >
            Post
          </Button>
        </CardActions>

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent>
            <Typography variant="subtitle2">Comments</Typography>
            <Typography variant="body2" color="text.secondary">
              Buraya yorumlar gelecek...
            </Typography>
          </CardContent>
        </Collapse>
      </Card>

      <Snackbar
        open={successOpen}
        autoHideDuration={2500}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Post created successfully
        </Alert>
      </Snackbar>
    </>
  );
}

export default PostsForm;