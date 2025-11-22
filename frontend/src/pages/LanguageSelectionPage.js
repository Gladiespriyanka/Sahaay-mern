import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  TextField,
  InputAdornment,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { toast } from "react-toastify";

const LanguageSelectionPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { currentLanguage, changeLanguage, getSupportedLanguages, t } =
    useLanguage();
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);
  const navigate = useNavigate();
  const supportedLanguages = getSupportedLanguages();

  const filteredLanguages = supportedLanguages.filter((language) =>
    language.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    changeLanguage(language);
    toast.success(`Language changed to ${language}`);
    // Navigate to home page after language selection
    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f5f5f5",
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="md">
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
            {/* Search Bar */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <TextField
                  fullWidth
                  placeholder={t("search")}
                  variant="outlined"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#f9f9f9",
                      borderRadius: 2,
                    },
                  }}
                />
                <Button
                  variant="contained"
                  sx={{
                    px: 3,
                    backgroundColor: "#4285f4",
                    "&:hover": {
                      backgroundColor: "#3367d6",
                    },
                    borderRadius: 2,
                    textTransform: "none",
                  }}
                >
                  {t("search")}
                </Button>
              </Box>
            </Box>

            {/* Title */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 600,
                color: "#333",
                mb: 4,
              }}
            >
              {t("selectLanguage")}
            </Typography>

            {/* Language Grid */}
            <Grid container spacing={2}>
              {filteredLanguages.map((language, index) => (
                <Grid item xs={6} sm={4} md={3} key={language}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Button
                      fullWidth
                      variant={
                        selectedLanguage === language ? "contained" : "outlined"
                      }
                      onClick={() => handleLanguageSelect(language)}
                      sx={{
                        py: 2,
                        fontSize: "1rem",
                        fontWeight: 500,
                        borderColor: "#e0e0e0",
                        color: selectedLanguage === language ? "white" : "#333",
                        backgroundColor:
                          selectedLanguage === language
                            ? "#4285f4"
                            : "transparent",
                        borderRadius: 2,
                        textTransform: "none",
                        "&:hover": {
                          borderColor: "#4285f4",
                          backgroundColor:
                            selectedLanguage === language
                              ? "#3367d6"
                              : "#f0f4ff",
                        },
                      }}
                    >
                      {language}
                    </Button>
                  </motion.div>
                </Grid>
              ))}
            </Grid>

            {filteredLanguages.length === 0 && (
              <Box sx={{ textAlign: "center", py: 4 }}>
                <Typography variant="body1" color="text.secondary">
                  No languages found matching your search.
                </Typography>
              </Box>
            )}
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LanguageSelectionPage;
