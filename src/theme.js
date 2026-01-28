import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "Playfair Display, serif",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: "transparent",
        },
      },
    },
  },
});

export default theme;
