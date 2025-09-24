import { Box, Image } from "@chakra-ui/react";

export const BackgroundLogin = () => {
  return (
    <>
      <Box marginTop="80px" position="fixed" bottom={0} left={0} right={0} height="100vh">
        <Image
          src="/intelligence/backgroundlogin.svg"
          alt="BackgroundLogin"
          objectFit="cover"
          width="100%"
          height="100%"
        />
      </Box>
    </>
  );
};
