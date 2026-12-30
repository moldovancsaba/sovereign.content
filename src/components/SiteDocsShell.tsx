"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Anchor,
  DocsShell,
  LabelText,
  MetadataText,
  SidebarNav,
  SidebarNavItem,
} from "@sovereignsquad/gds/client";
import type { ReactNode } from "react";
import { DOC_NAV, isNavActive } from "@/lib/nav";

export function SiteDocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const primaryNavigation = (
    <SidebarNav>
      {DOC_NAV.map((item) => (
        <SidebarNavItem
          key={item.id}
          component={Link}
          href={item.href}
          label={item.label}
          active={isNavActive(pathname, item.href)}
        />
      ))}
    </SidebarNav>
  );

  return (
    <DocsShell
      brand={
        <Anchor component={Link} href="/" underline="never">
          <LabelText>Sovereign Content</LabelText>
        </Anchor>
      }
      headerContext="Process SSOT"
      primaryNavigation={primaryNavigation}
      contentWidth="xl"
      mobileNavigationMode="drawer"
      pageFooter={
        <MetadataText>
          SSOT for agentic catalogue improvement. Content stays in data stores; this site holds
          transfer knowledge only. UI via{" "}
          <Anchor
            href="https://sovereignsquad.github.io/general-design-system"
            target="_blank"
            rel="noreferrer"
          >
            General Design System
          </Anchor>
          .
        </MetadataText>
      }
    >
      {children}
    </DocsShell>
  );
}
