import { defineStyleConfig } from "@chakra-ui/react";

export const linkTheme = defineStyleConfig({
  baseStyle: {
    textDecoration: "underline",
    _focusVisible: {
      outline: "2px solid",
      outlineColor: "state.focus",
      outlineOffset: "2px",
    },
  },
  variants: {
    primary: {
      color: "primary.600",
    },
  },
  defaultProps: {
    variant: "primary",
  },
});
