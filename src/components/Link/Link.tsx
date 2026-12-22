import {
  Link as ChakraLink,
  VisuallyHidden,
  chakra,
  forwardRef,
} from "@chakra-ui/react";
import type { LinkProps as ChakraLinkProps } from "@chakra-ui/react";
import * as React from "react";

export interface LinkProps extends ChakraLinkProps {
  /** Decorative icon shown before the link text. Hidden from screen readers */
  leftIcon?: React.ReactElement;
  /** Decorative icon shown after the link text. Hidden from screen readers */
  rightIcon?: React.ReactElement;
}

// Chakra's forwardRef preserves the typing of the `as` prop,
// e.g. <Link as={RouterLink} to="/">
export const Link = forwardRef<LinkProps, "a">((props, ref) => {
  const { leftIcon, rightIcon, isExternal, children, ...rest } = props;
  return (
    <ChakraLink ref={ref} isExternal={isExternal} {...rest}>
      {leftIcon && (
        <chakra.span marginEnd={1} aria-hidden>
          {leftIcon}
        </chakra.span>
      )}
      {children}
      {rightIcon && (
        <chakra.span marginStart={1} aria-hidden>
          {rightIcon}
        </chakra.span>
      )}
      {isExternal && <VisuallyHidden> (opens in new tab)</VisuallyHidden>}
    </ChakraLink>
  );
});

Link.displayName = "Link";
