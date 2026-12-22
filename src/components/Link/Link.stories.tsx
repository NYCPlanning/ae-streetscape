import type { Meta, StoryObj } from "@storybook/react";
import { getThemingArgTypes } from "@chakra-ui/storybook-addon";
import { ChevronLeftIcon, ChevronRightIcon, ExternalLinkIcon } from "../Icon";
import { Link } from "./Link";
import { theme } from "../../theme";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  argTypes: {
    ...getThemingArgTypes(theme, "Link"),
    children: { type: "string" },
    isExternal: { control: "boolean" },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
    href: "#",
    children: "Link text",
  },
};

// isExternal opens the link in a new tab and adds screen reader text
export const External: Story = {
  args: {
    href: "https://www.nyc.gov/site/planning/index.page",
    isExternal: true,
    children: "Department of City Planning",
    rightIcon: <ExternalLinkIcon />,
  },
};

export const WithLeftIcon: Story = {
  args: {
    href: "#",
    children: "Back",
    leftIcon: <ChevronLeftIcon />,
  },
};

export const WithRightIcon: Story = {
  args: {
    href: "#",
    children: "Next",
    rightIcon: <ChevronRightIcon />,
  },
};
