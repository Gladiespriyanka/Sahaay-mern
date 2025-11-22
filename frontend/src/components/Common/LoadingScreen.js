import React from "react";
import { Box, Typography } from "@mui/material";

const LoadingScreen = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
        zIndex: 9999,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: "#333",
          fontSize: "1.2rem",
          fontWeight: 400,
        }}
      >
        Loading...
      </Typography>
    </Box>
  );
};

export default LoadingScreen;
