import { createTheme } from "@mui/material/styles";

// Professional, sophisticated theme designed for seniors
export const professionalTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2E3A59", // Deep navy blue - trustworthy and professional
      light: "#4A5B7C", // Lighter navy
      dark: "#1A2332", // Darker navy
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#8B5A3C", // Warm cognac brown - sophisticated and warm
      light: "#B8835D", // Lighter brown
      dark: "#5D3A26", // Darker brown
      contrastText: "#FFFFFF",
    },
    tertiary: {
      main: "#4A6741", // Forest green - calm and natural
      light: "#6B8A60", // Lighter green
      dark: "#2F4229", // Darker green
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F8F9FA", // Clean, professional white-grey
      paper: "#FFFFFF", // Pure white for cards
      secondary: "#F1F3F5", // Subtle grey for sections
    },
    text: {
      primary: "#2C3E50", // Dark blue-grey for excellent readability
      secondary: "#5A6C7D", // Medium grey-blue
      disabled: "#9BA3AF", // Light grey
    },
    success: {
      main: "#27AE60", // Professional green
      light: "#58C083", // Lighter green
      dark: "#1E8449", // Darker green
    },
    error: {
      main: "#C0392B", // Professional red
      light: "#E74C3C", // Lighter red
      dark: "#922B21", // Darker red
    },
    warning: {
      main: "#D68910", // Professional amber
      light: "#F39C12", // Lighter amber
      dark: "#B7950B", // Darker amber
    },
    info: {
      main: "#2980B9", // Professional blue
      light: "#5DADE2", // Lighter blue
      dark: "#1F618D", // Darker blue
    },
    divider: "#E1E8ED",
    action: {
      hover: "rgba(46, 58, 89, 0.04)",
      selected: "rgba(46, 58, 89, 0.08)",
      disabled: "rgba(46, 58, 89, 0.26)",
      disabledBackground: "rgba(46, 58, 89, 0.12)",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Segoe UI", "Arial", sans-serif', // Professional, highly readable fonts
    fontSize: 16, // Larger base font size for seniors
    h1: {
      fontSize: "2.75rem",
      fontWeight: 600,
      letterSpacing: "-0.01em",
      color: "#2C3E50",
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "2.25rem",
      fontWeight: 600,
      letterSpacing: "-0.01em",
      color: "#2C3E50",
      lineHeight: 1.3,
    },
    h3: {
      fontSize: "1.875rem",
      fontWeight: 600,
      color: "#2C3E50",
      lineHeight: 1.4,
    },
    h4: {
      fontSize: "1.5rem",
      fontWeight: 600,
      color: "#2C3E50",
      lineHeight: 1.4,
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 500,
      color: "#2C3E50",
      lineHeight: 1.5,
    },
    h6: {
      fontSize: "1.125rem",
      fontWeight: 500,
      color: "#2C3E50",
      lineHeight: 1.5,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
      color: "#2C3E50",
    },
    body2: {
      fontSize: "0.9rem",
      lineHeight: 1.6,
      color: "#5A6C7D",
    },
    caption: {
      fontSize: "0.85rem",
      color: "#5A6C7D",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
      fontSize: "1rem",
    },
  },
  shape: {
    borderRadius: 8, // More conservative border radius
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          textTransform: "none",
          fontWeight: 500,
          fontSize: "1rem",
          padding: "12px 24px",
          boxShadow: "none",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(46, 58, 89, 0.15)",
            transform: "translateY(-1px)",
          },
          "&:active": {
            transform: "translateY(0px)",
          },
        },
        contained: {
          background: "linear-gradient(135deg, #2E3A59 0%, #4A5B7C 100%)",
          "&:hover": {
            background: "linear-gradient(135deg, #1A2332 0%, #2E3A59 100%)",
          },
        },
        outlined: {
          borderColor: "#2E3A59",
          color: "#2E3A59",
          borderWidth: "2px",
          "&:hover": {
            borderColor: "#1A2332",
            backgroundColor: "rgba(46, 58, 89, 0.04)",
            borderWidth: "2px",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0 2px 12px rgba(0, 0, 0, 0.08)",
          border: "1px solid #E1E8ED",
          background: "#FFFFFF",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.12)",
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            fontSize: "1rem",
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#2E3A59",
              borderWidth: "2px",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#2E3A59",
              borderWidth: "2px",
            },
          },
          "& .MuiInputLabel-root": {
            fontSize: "1rem",
            "&.Mui-focused": {
              color: "#2E3A59",
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: "6px",
          fontWeight: 500,
          fontSize: "0.9rem",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          color: "#2C3E50",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
          borderBottom: "1px solid #E1E8ED",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#FFFFFF",
          borderRight: "1px solid #E1E8ED",
        },
      },
    },
  },
});
