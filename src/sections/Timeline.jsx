import { Box, Typography, Container, Paper } from "@mui/material";
import { motion } from "framer-motion";
import CelebrationIcon from "@mui/icons-material/Celebration";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import WineBarIcon from "@mui/icons-material/WineBar";
import CakeIcon from "@mui/icons-material/Cake";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

const events = [
  { time: "17:00", title: "Recepción de invitados", icon: <CelebrationIcon /> },
  { time: "18:00", title: "Ceremonia", icon: <FavoriteIcon /> },
  { time: "20:00", title: "Cena", icon: <RestaurantIcon /> },
  { time: "21:30", title: "Brindis", icon: <WineBarIcon /> },
  { time: "22:00", title: "Corte del pastel", icon: <CakeIcon /> },
  { time: "23:00", title: "Fiesta", icon: <MusicNoteIcon /> },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Timeline() {
  return (
    <Box
      id="timeline"
      sx={{
        py: 12,
        backgroundColor: "#F8F5F0",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h2" sx={{textAlign:"center", mb: 10 }}>
          Cronograma
        </Typography>

        <Box
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{
            position: "relative",
          }}
        >
          {/* Línea timeline */}
          <Box
            sx={{
              position: "absolute",
              left: { xs: "8px", md: "50%" },
              transform: { xs: "none", md: "translateX(-50%)" },
              top: 0,
              width: "2px",
              height: "100%",
              backgroundColor: "#C9A96E",
            }}
          />

          {events.map((event, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: {
                  xs: "flex-start",
                  md: index % 2 === 0 ? "flex-start" : "flex-end",
                },
                mb: 6,
                pl: { xs: 4, md: 0 },
              }}
            >
              {/* Punto */}
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 0, md: "50%" },
                  top: 30,
                  transform: {
                    xs: "none",
                    md: "translateX(-50%)",
                  },
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  backgroundColor: "#C9A96E",
                  zIndex: 2,
                }}
              />

              {/* Card */}
              <Paper
                component={motion.div}
                variants={itemVariants}
                elevation={3}
                sx={{
                  width: { xs: "100%", md: "45%" },
                  p: 3,
                  borderRadius: 3,
                }}
              >
                <Box
                  sx={{
                    color: "#C9A96E",
                    mb: 2,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    "& svg": {
                      fontSize: 32,
                    },
                  }}
                >
                  {event.icon}
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: "#C9A96E",
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  {event.time}
                </Typography>

                <Typography variant="body1">{event.title}</Typography>
              </Paper>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
