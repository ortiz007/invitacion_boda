import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
//Animacion principal
const containerVariant = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  },
};
const Hero = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1974&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/**overlay oscuro elegante */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
        }}
      />

      {/**Contenido */}
      <Container
        component={motion.div}
        variants={containerVariant}
        initial="hidden"
        animate="visible"
        sx={{ position: "relative", textAlign: "center", color: "#fff" }}
      >
        <Typography variant="h1" sx={{ mb: 2 }}>
          Sofia & Daniel
        </Typography>
        <Typography variant="h5" sx={{ mb: 2 }}>
          25 de Diciembre, 2026
        </Typography>
        <Typography
          variant="body1"
          sx={{
            maxWidth: "500px",
            margin: "0 auto",
            fontStyle: "italic",
          }}
        >
          "Dos almas, un solo corazon. Te invitamos a compartir nuestro gran
          dia"
        </Typography>
      </Container>
    </Box>
  );
};
export default Hero;
