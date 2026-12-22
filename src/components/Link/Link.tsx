import {
  Link as ChakraLink,
  VisuallyHidden,
  forwardRef,
} from "@chakra-ui/react";
import type { LinkProps as ChakraLinkProps } from "@chakra-ui/react";
import { ExternalLinkIcon } from "../Icon";

export interface LinkProps extends ChakraLinkProps {}

// Chakra's forwardRef preserves the typing of the `as` prop,
// e.g. <Link as={RouterLink} to="/">
export const Link = forwardRef<LinkProps, "a">((props, ref) => {
  const { isExternal, children, ...rest } = props;
  return (
    <ChakraLink ref={ref} isExternal={isExternal} {...rest}>
      {children}
      {isExternal && (
        <>
          {" "}
          <ExternalLinkIcon mx="2px" aria-hidden />
          <VisuallyHidden>(opens in new tab)</VisuallyHidden>
        </>
      )}
    </ChakraLink>
  );
});

Link.displayName = "Link";
