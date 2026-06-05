import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";

export default function Location() {
  return (
    <Box
      sx={{
        py: 12,
        backgroundColor: "#F8F5F0",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{ textAlign:"center", mb: 6 }}
        >
          Ubicación
        </Typography>

        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          sx={{
            overflow: "hidden",
            borderRadius: 5,
            boxShadow: 4,
          }}
        >
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.433629541828!2d-68.13375132562341!3d-16.504191840831815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915f207ad2aeca49%3A0x8a57920f1aed7e08!2sPlaza%20del%20Estudiante!5e0!3m2!1ses-419!2sbo!4v1777997209446!5m2!1ses-419!2sbo"
            width="100%"
            height="450"
            style={{
              border: 0,
            }}
            allowFullScreen=""
            loading="lazy"
          />
        </Box>
      </Container>
    </Box>
  );
}
