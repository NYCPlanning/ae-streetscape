import { theme } from "./theme";
import { StreetscapeProvider } from "./StreetscapeProvider";

export * from "@chakra-ui/layout";
export * from "@chakra-ui/media-query";
export * from "./components";
// Take precedence over the Link exported by @chakra-ui/layout
export { Link } from "./components";
export type { LinkProps } from "./components";
export { theme, StreetscapeProvider };
