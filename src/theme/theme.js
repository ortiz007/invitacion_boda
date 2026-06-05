import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#C9A96E", // dorado elegante
    },
    secondary: {
      main: "#F8F5F0", // blanco cálido
    },
    background: {
      default: "#FFFFFF",
    },
    text: {
      primary: "#2C2C2C",
    },
  },
  typography: {
    fontFamily: "'Montserrat', sans-serif",
    h1: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
    },
    h2: {
      fontFamily: "'Playfair Display', serif",
    },
  },
});

export default theme;