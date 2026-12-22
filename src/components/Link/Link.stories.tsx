import type { Meta, StoryObj } from "@storybook/react";
import { getThemingArgTypes } from "@chakra-ui/storybook-addon";
import { ChevronLeftIcon, ChevronRightIcon } from "../Icon";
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

// isExternal opens the link in a new tab and adds the icon and screen reader text
export const External: Story = {
  args: {
    href: "https://www.nyc.gov/site/planning/index.page",
    isExternal: true,
    children: "Department of City Planning",
  },
};

export const WithLeftIcon = () => (
  <Link href="#" display="inline-flex" alignItems="center" gap={1}>
    <ChevronLeftIcon aria-hidden />
    Back
  </Link>
);

export const WithRightIcon = () => (
  <Link href="#" display="inline-flex" alignItems="center" gap={1}>
    Next
    <ChevronRightIcon aria-hidden />
  </Link>
);
