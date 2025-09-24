import { Box, Image } from "@chakra-ui/react";

export const Background = () => {
  return (
    <>
      <Box  bottom={0} left={0} right={0} height="100vh" position={'fixed'} zIndex={-2}>
        <Image
          src="/intelligence/background.svg"
          alt="Background"
          objectFit="cover"
          width="100%"
          height="100%"
          zIndex={-2}
        />
      </Box>
    </>
  );
};
