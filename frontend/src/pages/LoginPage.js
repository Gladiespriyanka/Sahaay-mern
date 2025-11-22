import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let success = false;

      if (isSignUp) {
        success = await register({ name, email, password });
      } else {
        success = await login(email, password);
      }

      if (success) {
        navigate("/language-selection");
      }
    } catch (error) {
      console.error("Authentication error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f5f5",
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 2,
              background: "white",
              border: "1px solid #e0e0e0",
            }}
          >
            {/* Header */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 600,
                  color: "#333",
                  mb: 2,
                }}
              >
                {isSignUp ? "Sign up" : "Login or signup"}
              </Typography>
            </Box>

            {/* Form */}
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={3}>
                {isSignUp && (
                  <Box>
                    <Typography variant="body1" sx={{ mb: 1, color: "#333" }}>
                      Name
                    </Typography>
                    <TextField
                      fullWidth
                      placeholder="Name"
                      variant="outlined"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "#f9f9f9",
                          borderRadius: 2,
                        },
                      }}
                    />
                  </Box>
                )}

                <Box>
                  <Typography variant="body1" sx={{ mb: 1, color: "#333" }}>
                    Email
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Email"
                    variant="outlined"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "#f9f9f9",
                        borderRadius: 2,
                      },
                    }}
                  />
                </Box>

                <Box>
                  <Typography variant="body1" sx={{ mb: 1, color: "#333" }}>
                    Password
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Password"
                    variant="outlined"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "#f9f9f9",
                        borderRadius: 2,
                      },
                    }}
                  />
                </Box>

                {/* Login Button */}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 500,
                    backgroundColor: "#4285f4",
                    "&:hover": {
                      backgroundColor: "#3367d6",
                    },
                    borderRadius: 2,
                    textTransform: "none",
                  }}
                >
                  {loading ? "Please wait..." : isSignUp ? "Sign up" : "Log in"}
                </Button>

                {/* Sign up Button */}
                {!isSignUp && (
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => setIsSignUp(true)}
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: 500,
                      borderColor: "#e0e0e0",
                      color: "#333",
                      borderRadius: 2,
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#ccc",
                        backgroundColor: "#f9f9f9",
                      },
                    }}
                  >
                    Sign up
                  </Button>
                )}

                {isSignUp && (
                  <Button
                    fullWidth
                    variant="text"
                    onClick={() => setIsSignUp(false)}
                    sx={{
                      py: 1,
                      fontSize: "0.9rem",
                      color: "#666",
                      textTransform: "none",
                    }}
                  >
                    Already have an account? Log in
                  </Button>
                )}
              </Stack>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LoginPage;
