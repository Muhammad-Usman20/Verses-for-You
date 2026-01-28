

import { Grid, Card, CardContent, Typography, CardMedia, Box } from "@mui/material";
import { motion } from "framer-motion";

// Example data: replace with your images and captions
const poems = [
    {
      id: 1,
      image: "/logo.png",
      caption: "Every story deserves a name. This is ours: VersesForYou 🖤",
    },
  {
    id: 2,
    image: "/welvers.png",
    caption: "Step in, let the verses find you 🌙",
  },
  //   { id: 3, image: "/poem3.png", caption: "Poetry is the music of the soul." },
];

export default function PoetryCards() {
  return (
    <Grid container spacing={4} sx={{ px: { xs: 2, md: 6 }, pb: 10 }}>
      {poems.map((poem) => (
        <Grid item xs={12} sm={6} md={4} key={poem.id}>
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              boxShadow: "0px 0px 0px rgba(0,0,0,0)",
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              boxShadow: "0px 12px 25px rgba(0,0,0,0.15)",
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Grid item xs={12} sm={6} md={4} key={poem.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  backgroundColor: "rgba(252, 191, 217, 0.75)",
                  backdropFilter: "blur(8px)",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: { xs: 300, md: 350 },
                  width: "100%", // fill Grid cell
                  maxWidth: 350, // constrain max width on PC
                  margin: "0 auto", // center card horizontally
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                {/* Image */}
                <Box
                  sx={{
                    width: "100%",
                    flexShrink: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={poem.image}
                    alt="Poetry Image"
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: { xs: 180, md: 220 },
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* Caption */}
                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      whiteSpace: "pre-line",
                      fontStyle: "italic",
                      fontWeight: 700,
                      fontSize: { xs: "1rem", md: "1.2rem" },
                    }}
                  >
                    {poem.caption}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  );
}
