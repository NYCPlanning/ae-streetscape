import { theme } from "./theme";
import { StreetscapeProvider } from "./StreetscapeProvider";

export * from "@chakra-ui/layout";
export * from "@chakra-ui/media-query";
export * from "./components";
// Unlike our other components, Link shares its name with an export of
// @chakra-ui/layout (re-exported above). Export it explicitly so ours wins.
export { Link } from "./components";
export type { LinkProps } from "./components";
export { theme, StreetscapeProvider };
