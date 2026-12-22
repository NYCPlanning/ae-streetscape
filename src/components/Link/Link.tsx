import {
  Link as ChakraLink,
  VisuallyHidden,
  chakra,
  forwardRef,
} from "@chakra-ui/react";
import type { LinkProps as ChakraLinkProps } from "@chakra-ui/react";
import * as React from "react";
import { ExternalLinkIcon } from "../Icon";

export interface LinkProps extends ChakraLinkProps {
  /** Decorative icon shown before the link text. Hidden from screen readers */
  leftIcon?: React.ReactElement;
  /**
   * Decorative icon shown after the link text. Hidden from screen readers.
   * Replaces the default external link icon when `isExternal` is set
   */
  rightIcon?: React.ReactElement;
  /** Hides the icon that `isExternal` adds by default */
  hideExternalIcon?: boolean;
}

// Chakra's forwardRef preserves the typing of the `as` prop,
// e.g. <Link as={RouterLink} to="/">
export const Link = forwardRef<LinkProps, "a">((props, ref) => {
  const {
    leftIcon,
    rightIcon,
    isExternal,
    hideExternalIcon,
    children,
    ...rest
  } = props;
  const externalIcon =
    isExternal && !hideExternalIcon ? <ExternalLinkIcon /> : undefined;
  const endIcon = rightIcon ?? externalIcon;

  return (
    <ChakraLink ref={ref} isExternal={isExternal} {...rest}>
      {leftIcon && (
        <chakra.span marginEnd={1} aria-hidden>
          {leftIcon}
        </chakra.span>
      )}
      {children}
      {endIcon && (
        <chakra.span marginStart={1} aria-hidden>
          {endIcon}
        </chakra.span>
      )}
      {isExternal && <VisuallyHidden> (opens in new tab)</VisuallyHidden>}
    </ChakraLink>
  );
});

Link.displayName = "Link";
