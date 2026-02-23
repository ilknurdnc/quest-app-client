import { Avatar, Box, Typography } from "@mui/material";
import { lightBlue } from "@mui/material/colors";

function Comment({ comment }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1.2,
        mt: 1.5
      }}
    >
      <Avatar
        sx={{
          width: 32,
          height: 32,
          bgcolor: lightBlue[500],
          fontSize: 14
        }}
      >
        {comment?.user?.userName?.charAt(0)?.toUpperCase() || "U"}
      </Avatar>

      <Box
        sx={{
          bgcolor: "#f7f8fa",
          px: 1.4,
          py: 0.8,
          borderRadius: 2,
          maxWidth: "100%"
        }}
      >
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 600,
            lineHeight: 1.2
          }}
        >
          {comment?.user?.userName || "Unknown User"}
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: "text.secondary"
          }}
        >
          {comment?.text}
        </Typography>
      </Box>
    </Box>
  );
}

export default Comment;