"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

export default function NavigationLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink {...props} prefetch={false} data-indus-navigation-link="true" />;
}