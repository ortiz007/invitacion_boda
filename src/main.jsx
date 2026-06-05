import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider, CssBaseline, GlobalStyles } from "@mui/material";
import theme from "./theme/theme";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <GlobalStyles
        styles={{
          html: {
            scrollBehavior: "smooth",
          },
          body: {
            margin: 0,
            padding: 0,
            overflowX: "hidden",
            backgroundColor: "#FFFFFF",
          },
          "*": {
            boxSizing: "border-box",
          },
        }}
      />

      <App />
    </ThemeProvider>
  </React.StrictMode>
);