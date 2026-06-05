import {
  Box,
  Typography,
  Container,
  Button,
  Paper,
} from "@mui/material";
import { motion } from "framer-motion";

export default function RSVP() {
  return (
    <Box
      sx={{
        py: 12,
      }}
    >
      <Container maxWidth="md">
        <Paper
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          elevation={3}
          sx={{
            p: { xs: 4, md: 8 },
            borderRadius: 4,
            textAlign: "center",
          }}
        >
          <Typography
            variant="h2"
            sx={{ mb: 3 }}
          >
            Confirma tu asistencia
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 5,
              maxWidth: 500,
              mx: "auto",
            }}
          >
            Nos encantaría contar contigo en este día tan especial.
            Por favor confirma tu asistencia antes del 10 de diciembre.
          </Typography>

          {/* BOTÓN */}
          <Button
            variant="contained"
            size="large"
            href="https://forms.gle/dUEMEQBN4HG5fXXL6"
            target="_blank"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: 10,
              fontSize: "1rem",
            }}
          >
            Confirmar asistencia
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}