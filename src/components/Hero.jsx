// import { Box, Typography } from "@mui/material";

// export default function Hero() {
//   return (
//     <Box
//       sx={{
//         textAlign: "center",
//         py: { xs: 8, md: 12 },
//         px: 2,
//       }}
//     >
//       <Typography variant="h4" sx={{ mb: 2, fontWeight: 400 }}>
//         Words written softly,
//         <br /> for hearts that feel deeply.
//       </Typography>

//       <Typography variant="body2" sx={{ opacity: 0.7 }}>
//         — Verses For You
//       </Typography>
//     </Box>
//   );
// }

import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: { xs: 8, md: 12 },
        px: 2,
      }}
    >
      {/* Animated Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <Typography
          variant="h4"
          sx={{
            mb: 3,
            fontWeight: 500,
            lineHeight: 1.4,
            letterSpacing: "0.5px",
            fontStyle: "italic", // makes it feel poetic
            color: "#222",
            fontSize: { xs: "1.8rem", md: "2.5rem" },
          }}
        >
          <b>Welcome to "Verses for You"</b>
          <br /> Poetry Written for One Soul
        </Typography>
      </motion.div>

      {/* Animated Subtext */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <Typography
          variant="body2"
          sx={{
            opacity: 0.8,
            fontStyle: "italic",
            letterSpacing: "0.3px",
            fontSize: { xs: "1rem", md: "1.2rem" },
          }}
        >
          — Verses For You
        </Typography>
      </motion.div>
    </Box>
  );
}
