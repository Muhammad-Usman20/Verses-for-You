import { Box } from "@mui/material";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import PoetryCards from "./components/PoetryCards";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        // background: "linear-gradient(135deg, #dfe4ea 0%, #c8d1db 50%, #b0bac7 100%)",
        // background: linear-gradient(135deg, #dfe4ea 0%, #c8d1db 50%, #b0bac7 100%);
            background: 'radial-gradient(circle, #f4c7e3 0%, #c9dcf1 50%, #ffc5c5 100%)',



      }}
    >
      <Navbar />
      <Hero />
      <About />
      <PoetryCards />
    </Box>
  );
}

export default App;
