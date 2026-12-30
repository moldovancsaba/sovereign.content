"use client";

import type { ReactNode } from "react";
import {
  DocsCodeBlock,
  DocsPageShell,
  GdsBox,
  GdsProse,
  GdsTableScrollContainer,
  InlineAlert,
  Table,
} from "@sovereignsquad/gds/client";

type FooterNext = { label: string; href: string };

export function DocShell({
  title,
  lead,
  eyebrow,
  footerNext,
  children,
}: {
  /** Kept for aria / future breadcrumbs; DocsShell owns the left nav. */
  current?: string;
  title: string;
  lead?: ReactNode;
  eyebrow?: string;
  footerNext?: FooterNext;
  children: ReactNode;
}) {
  return (
    <DocsPageShell title={title} lead={lead} eyebrow={eyebrow} footerNext={footerNext}>
      <GdsProse>{children}</GdsProse>
    </DocsPageShell>
  );
}

export function DocCallout({
  title = "Note",
  children,
  severity = "info",
}: {
  title?: string;
  children: ReactNode;
  severity?: "info" | "warning" | "success" | "neutral";
}) {
  return (
    <GdsBox my="stack-gap">
      <InlineAlert title={title} message={children} severity={severity} live={false} />
    </GdsBox>
  );
}

export function DocCode({ code }: { code: string }) {
  return (
    <GdsBox my="stack-gap">
      <DocsCodeBlock code={code} />
    </GdsBox>
  );
}

export function DocTable({ children }: { children: ReactNode }) {
  return (
    <GdsBox my="stack-gap">
      <GdsTableScrollContainer minWidth="var(--container-size-xs)">
        <Table>{children}</Table>
      </GdsTableScrollContainer>
    </GdsBox>
  );
}

export function DocTableHead({ children }: { children: ReactNode }) {
  return <Table.Thead>{children}</Table.Thead>;
}

export function DocTableBody({ children }: { children: ReactNode }) {
  return <Table.Tbody>{children}</Table.Tbody>;
}

export function DocTableRow({ children }: { children: ReactNode }) {
  return <Table.Tr>{children}</Table.Tr>;
}

export function DocTableHeader({ children }: { children?: ReactNode }) {
  return <Table.Th>{children}</Table.Th>;
}

export function DocTableCell({ children }: { children?: ReactNode }) {
  return <Table.Td>{children}</Table.Td>;
}
