import { Box,Typography,Container } from "@mui/material";
import { motion } from "framer-motion";
const fadeup={
    hidden: {
    opacity: 0,
    y: 24,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
const staggerContainer={
    hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};
//contenedor con stagger
const containerVariants={
    hidden:{},
    visible:{
        transition:{
            staggerChildren:0.4,
        },
    },
}
//animacion por linea
const itemVariants={
    hidden:{
        opacity:0, y:30
    },
    visible:{
        opacity:1, y:0,
        transition:{
            duration:0.8,
            ease:"easeOut",
        },
    },

};
const Intro=()=>{
    return(
        <Box
            sx={{py:10,
                backgroundColor:"#F8F5F0",
                textAlign:"center",
            }}
        >
            <Container
                component={motion.div}
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{once:true}}
            >
                <Typography 
                    component={motion.p}
                    variants={fadeup}
                    variant="h5"
                    sx={{mb:2}}
                >
                    Con mucha alegria queremos invitarte a ser parte de uno de los dias mas importantes de nuestras vidas.
                </Typography>
                <Typography
                    component={motion.p}
                    variants={fadeup}
                    variant="body1"
                    sx={{mb:2}}
                >
                    Acompañamos a celebrar el amor, la union y el comienzo de esta nueva estapa juntos.
                </Typography>
                <Typography
                    component={motion.p}
                    variants={fadeup}
                    variant="h6"
                    sx={{mt:4, fontFamily:"'Playfair Display',serif",}}
                >
                    Sofia & Daniel
                </Typography>

            </Container>
        </Box>
    );
}
export default Intro;