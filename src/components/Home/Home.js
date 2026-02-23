import { useState, useEffect } from "react";
import Posts from "../Posts/Posts";
import PostsForm from "../Posts/PostsForm";
import { Box, Button, Typography } from "@mui/material";

import { fetchPosts } from "../../api/api";

function Home() {
  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [postList, setPostList] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const pageSize = 5;

  const loadPosts = (pageNumber) => {
    setIsLoaded(false);

    fetchPosts(pageNumber, pageSize)
      .then((result) => {
        setPostList(result.content || []);
        setTotalPages(result.totalPages || 0);
        setIsLoaded(true);
      })
      .catch((err) => {
        setError(err);
        setIsLoaded(true);
      });
  };

  useEffect(() => {
    loadPosts(page);
  }, [page]);

  const refreshPosts = () => {
    setPage(0);
    loadPosts(0); // ← kritik satır (page zaten 0 olsa bile fetch zorlanır)
  };

  if (error) {
    return <Typography color="error">Error: {error.message}</Typography>;
  }

  if (!isLoaded) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box
      maxWidth="sm"
      sx={{
        mt: 4,
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 2
      }}
    >
      <PostsForm
        user={{ id: 1, userName: "Test User" }}
        refreshPosts={refreshPosts}
      />
{postList.map((post) => (
  <Posts
    key={post.id}          // ⭐⭐⭐ KRİTİK SATIR
    postId={post.id}
    user={post.user}
    title={post.title}
    text={post.text}
    createdAt={post.createdAt}
  />
))}
      

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          mt: 2
        }}
      >
        <Button
          variant="contained"
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
        >
          Previous
        </Button>

        <Typography>
          Page {page + 1} / {totalPages}
        </Typography>

        <Button
          variant="contained"
          onClick={() =>
            setPage((p) => Math.min(p + 1, totalPages - 1))
          }
          disabled={page >= totalPages - 1}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
}

export default Home;