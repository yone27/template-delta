import { Box, Grid, GridItem, Image } from "@chakra-ui/react"
import Lottie from "lottie-react";
import IconLouder from "../../assets/lotties/IconLouder.json";

export const LoadingPage = () => {
  return (
    <>
    <Box
        marginTop="80px"
        position="fixed"
        bottom={0}
        left={0}
        right={0}
        height="100vh"
      >
        <Image
          src="/intelligence/background.svg"
          alt="Background"
          objectFit="cover"
          width="100%"
          height="100%"
          opacity="0.5"
        />
      </Box>
        <Grid justifyContent="center" position="relative" marginTop="10%">
          <GridItem>
            <Lottie animationData={IconLouder} />
          </GridItem>
        </Grid>
    </>
  )
}
