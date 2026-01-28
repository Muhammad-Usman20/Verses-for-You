// import { AppBar, Toolbar, Typography, Box } from "@mui/material";

// export default function Navbar() {
//   return (
//     <AppBar position="static" elevation={0} color="transparent">
//       <Toolbar
//         sx={{
//           justifyContent: "center",
//           py: 2,
//           display: "flex",
//           alignItems: "center",
//           flexDirection: { xs: "column", sm: "row" }, // <-- column on mobile, row on desktop
//         }}
//       >
//         {/* Logo from public folder */}
//         <Box
//           component="img"
//           src="/logo.png" // <-- directly from public folder
//           alt="Logo"
//           sx={{
//             height: 150, // adjust logo height
//             width: 150, // optional: adjust width
//             mr: 1, // space between logo and text
//           }}
//         />

//         {/* Page Name */}
//         <Typography
//           variant="h5"
//           sx={{
//             fontWeight: 700,
//             letterSpacing: 1,
//             textAlign: "center",
//             fontSize: { xs: "1.8rem", sm: "2.2rem" }, // bigger text on desktop
//           }}
//         >
//           <b> Verses For You</b>
//         </Typography>
//       </Toolbar>
//     </AppBar>
//   );
// }

import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }} // start slightly above
      animate={{ opacity: 1, y: 0 }} // slide down to position
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <AppBar position="static" elevation={0} color="transparent">
        <Toolbar
          sx={{
            justifyContent: "center",
            py: 2,
            display: "flex",
            alignItems: "center",
            flexDirection: { xs: "column", sm: "row" }, // column on mobile
          }}
        >
          {/* Logo */}
          <Box
            component="img"
            src="/logo.png"
            alt="Logo"
            sx={{
              height: 150,
              width: 150,
            }}
          />

          {/* Page Name */}
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              letterSpacing: 1,
              textAlign: "center",
              fontSize: { xs: "1.8rem", sm: "2.2rem" },
            }}
          >
            <b>Verses For You</b>
          </Typography>


        </Toolbar>
      </AppBar>
    </motion.div>
  );
}
