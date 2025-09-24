import { switchAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(switchAnatomy.keys);

const baseStyle = definePartsStyle({
  // define the part you're going to style
  container: {},
  thumb: {
    bg: "#EDF2F7",
    _checked: {
      bg: "#EDF2F7",
    },
  },
  track: {
    bg: "#FC8181",
    _checked: {
      bg: "#68D391",
    },
  },
});

export const switchTheme = defineMultiStyleConfig({ baseStyle });
