import React from "react";
import Maincontent from "./components/Maincontent/Maincontent";
import { Container, CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

// flips MUI styles (e.g. the Select label) for right-to-left layout
const rtlCache = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

const theme = createTheme({
  direction: "rtl",
  typography: {
    fontFamily: "'Cairo', sans-serif",
  },
});

export default function App() {
  return (
    <CacheProvider value={rtlCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container>
          <Maincontent />
        </Container>
      </ThemeProvider>
    </CacheProvider>
  );
}
