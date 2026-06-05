import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Button,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ChurchIcon from "@mui/icons-material/Church";
import CelebrationIcon from "@mui/icons-material/Celebration";

//Animacion general
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const Details = () => {
  return (
    <>
      <Box sx={{ py: 10 }}>
        <Container>
          <Typography variant="h2"  sx={{textAlign:"center", mb: 6 }}>
            Detalles del Evento
          </Typography>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            sx={{justifyContent:"center"}}
          >
            {/**Ceremonia */}
            <Card
              component={motion.div}
              custom={0}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              sx={{ flex: 1, textAlign: "center", p: 2 }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Ceremonia
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <AccessTimeIcon sx={{ color: "#C9A96E" }} />
                  <Typography>17:00</Typography>
                </Box>
                <Box sx={{display:"flex", justifyContent:"center",alignItems:"center", gap:1,mb:1}}>
                <ChurchIcon sx={{color:"#c9A96E"}}/>
                <Typography>Iglesia San Jose</Typography>
                </Box>
                <Box sx={{display:"flex", justifyContent:"center", alignItems:"center",mb:1,gap:1}}>
                <LocationOnIcon sx={{color:"#c9A96E"}}/>
                <Typography>Direccion: Av. Principal 123</Typography>
                </Box>

                <Button
                  variant="contained"
                  color="primary"
                  href="https://maps.app.goo.gl/nrM2YvcsoBJnsXTZ9"
                  target="_blank"
                >
                  Ver ubicacion
                </Button>
              </CardContent>
            </Card>
            {/**RECEPCION */}
            <Card
              component={motion.div}
              custom={1}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              sx={{ flex: 1, textAlign: "center", p: 2 }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Recepción
                </Typography>
                <Box sx={{display:"flex", alignItems:"center", justifyContent:"center", gap:1,mb:1}}>

                  <AccessTimeIcon sx={{ color: "#C9A96E" }} />
                <Typography>19:00</Typography>
                </Box>
                <Box sx={{display:"flex",justifyContent:"center", alignItems:"center",gap:1,mb:1}}>
                <CelebrationIcon sx={{color:"#C9A96E"}}/>
                <Typography>Salon Jardin Real</Typography>
                </Box>
                <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",gap:1,mb:1}}>
                <LocationOnIcon sx={{color:"#C9A96E"}}/>
                <Typography>Direccion: Calle Flores 456</Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  href="https://maps.app.goo.gl/x7yY6fUuSiV7PUzk9"
                  target="_blank"
                >
                  Ver ubicacion
                </Button>
              </CardContent>
            </Card>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

export default Details;
