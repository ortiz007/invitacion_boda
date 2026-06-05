import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Container,
  Stack,
  Paper,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

// Fecha objetivo
const weddingDate = new Date("2026-12-25T17:00:00");

export default function Countdown() {
  const calculateTimeLeft = () => {
    const difference = weddingDate - new Date();

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Días", value: timeLeft.days || 0 },
    { label: "Horas", value: timeLeft.hours || 0 },
    { label: "Minutos", value: timeLeft.minutes || 0 },
    { label: "Segundos", value: timeLeft.seconds || 0 },
  ];

  return (
    <Box
      sx={{
        py: 12,
        textAlign: "center",
      }}
    >
      <Container>
        <Typography variant="h2" sx={{ mb: 6 }}>
          Falta muy poco
        </Typography>

        <Box
  sx={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: {
      xs: 1,
      sm: 2,
      md: 3,
    },
    width: "100%",
    maxWidth: "900px",
    mx: "auto",
  }}
>
          {items.map((item, index) => (
            <Paper
              key={index}
              elevation={3}
              sx={{
                width: {xs:120,sm:140},
                height: {xs:120,sm:140},
                borderRadius: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AnimatePresence mode="wait">
                <Typography
                  component={motion.div}
                  key={item.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  variant="h3"
                  sx={{
                    color: "#C9A96E",
                    fontWeight: 600,
                  }}
                >
                  {item.value}
                </Typography>
              </AnimatePresence>

              <Typography variant="body1">
                {item.label}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
}