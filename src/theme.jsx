import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#00bfa5" },
    secondary: { main: "#80deea" },
    background: { default: "#f5f5f5" }
  },
  typography: {
    fontFamily: "Poppins, sans-serif"
  }
});

export default theme;
