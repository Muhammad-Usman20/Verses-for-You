// import { Box, Typography } from "@mui/material";

// export default function About() {
//   return (
//     <Box
//       sx={{
//         maxWidth: 700,
//         mx: "auto",
//         textAlign: "center",
//         py: 10,
//         px: 2,
//       }}
//     >
//       <Typography variant="h5" sx={{ mb: 3 }}>
//         About This Page
//       </Typography>

//       <Typography variant="body1" sx={{ opacity: 0.8 }}>
//         Verses For You is a quiet space where emotions become words.
//         Each verse is written with simplicity and honesty, meant for
//         those who find comfort in poetry.
//       </Typography>
//     </Box>
//   );
// }

import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Box
      sx={{
        maxWidth: 700,
        mx: "auto",
        textAlign: "center",
        py: { xs: 10, md: 12 },
        px: 2,
      }}
    >
      {/* Animated Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: "0.5px",
            fontStyle: "italic",
            color: "#222",
            fontSize: { xs: "1.6rem", md: "2rem" },
          }}
        >
          About This Page
        </Typography>
      </motion.div>

      {/* Animated Body Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <Typography
          variant="body1"
          sx={{
            opacity: 0.8,
            lineHeight: 1.6,
            letterSpacing: "0.3px",
            fontStyle: "italic",
            fontSize: { xs: "1rem", md: "1.2rem" },
          }}
        >
          Welcome to VersesForYou — a space where words speak the feelings the
          heart often keeps silent. Every verse here is written for one soul,
          capturing love, longing, heartbreak, and the quiet beauty of unspoken
          emotions. Some lines are soft whispers of joy, others echo the ache of
          loss, and a few linger in the delicate space between. Each poem is
          crafted to connect, to reflect, and to stay with you long after you’ve
          read it. Step in, take a breath, and let the verses find you.<br /> <br />
          Step in, take your time, and let the verses find you.
        </Typography>
      </motion.div>
    </Box>
  );
}
