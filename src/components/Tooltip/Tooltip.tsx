import { useRef } from "react";
import {
  Tooltip as ChakraTooltip,
  useOutsideClick,
  useBoolean,
  chakra,
} from "@chakra-ui/react";
import type { TooltipProps as ChakraTooltipProps } from "@chakra-ui/react";

export interface TooltipProps extends ChakraTooltipProps {}
export const Tooltip = ({
  children,
  ...restToolTipProps
}: ChakraTooltipProps) => {
  const ref = useRef(null);
  const [isOpen, setIsLabelOpen] = useBoolean(false);
  useOutsideClick({
    ref: ref,
    handler: setIsLabelOpen.off,
  });

  return (
    <ChakraTooltip isOpen={isOpen} {...restToolTipProps}>
      <chakra.div
        onMouseEnter={setIsLabelOpen.on}
        onMouseLeave={setIsLabelOpen.off}
        onFocus={setIsLabelOpen.on}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsLabelOpen.off();
          }
        }}
        onTouchStart={setIsLabelOpen.toggle}
        ref={ref}
        tabIndex={0}
        width={"fit-content"}
      >
        {children}
      </chakra.div>
    </ChakraTooltip>
  );
};
