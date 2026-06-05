import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";

export default function FinalMessage() {
  return (
    <Box
      sx={{
        py: 14,
        background: "linear-gradient(to bottom, #F8F5F0, #FFFFFF)",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <Typography
            variant="h2"
            sx={{
              mb: 4,
            }}
          >
            Te esperamos
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mb: 4,
              lineHeight: 1.8,
              fontWeight: 300,
            }}
          >
            Esperamos verte en nuestro gran día y compartir juntos
            un momento lleno de amor, alegría y recuerdos inolvidables.
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Playfair Display', serif",
              color: "#C9A96E",
            }}
          >
            Sofía & Daniel
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}