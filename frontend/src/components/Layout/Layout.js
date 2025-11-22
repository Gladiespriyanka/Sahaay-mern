import React from "react";
import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Typography,
  useMediaQuery,
  useTheme,
  Drawer,
} from "@mui/material";
import {
  Home as HomeIcon,
  Memory as MemoryIcon,
  Chat as ChatIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";

const Layout = ({ children }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { t } = useLanguage();

  const menuItems = [
    { text: t("home"), icon: <HomeIcon />, path: "/" },
    { text: t("memories"), icon: <MemoryIcon />, path: "/memories" },
    { text: t("chat"), icon: <ChatIcon />, path: "/chat" },
    { text: t("profile"), icon: <PersonIcon />, path: "/profile" },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) {
      // close drawer if on mobile
    }
  };

  const drawer = (
    <Box
      sx={{
        height: "100%",
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px)",
      }}
    >
      <Box
        sx={{
          p: 3,
          textAlign: "center",
          borderBottom: "1px solid #E1E8ED",
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "primary.main",
              fontWeight: 600,
              mb: 1,
            }}
          >
            Sahaay
          </Typography>
        </motion.div>
        <Typography variant="body2" color="text.secondary">
          Professional Memory Platform
        </Typography>
      </Box>

      <List sx={{ px: 2, py: 3 }}>
        {menuItems.map((menuItem, index) => (
          <motion.div
            key={menuItem.text}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <ListItem disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleNavigate(menuItem.path)}
                selected={location.pathname === menuItem.path}
                sx={{
                  borderRadius: 3,
                  transition: "all 0.3s",
                  "&.Mui-selected": {
                    backgroundColor: "primary.main",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "primary.dark",
                    },
                  },
                  "&:hover": {
                    backgroundColor: "action.hover",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color:
                      location.pathname === menuItem.path ? "white" : "inherit",
                    minWidth: 40,
                  }}
                >
                  {menuItem.icon}
                </ListItemIcon>
                <ListItemText
                  primary={menuItem.text}
                  sx={{
                    "& .MuiTypography-root": {
                      fontWeight:
                        location.pathname === menuItem.path ? 600 : 400,
                      color:
                        location.pathname === menuItem.path
                          ? "#fff"
                          : "inherit",
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          </motion.div>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Permanent Drawer */}
      <Box component="nav" sx={{ width: { md: 280 }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: 280,
              border: "none",
              background: "transparent",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: { xs: 8, md: 9 },
          px: { xs: 2, md: 4 },
          pb: 4,
          width: { md: `calc(100% - 280px)` },
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
};

export default Layout;
