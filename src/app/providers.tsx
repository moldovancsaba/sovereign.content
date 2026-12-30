"use client";

import { GdsProvider } from "@sovereignsquad/gds/client";
import type { ReactNode } from "react";
import { COLOR_SCHEME, siteTheme } from "@/theme/site";

/** Single app-wide GDS provider. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <GdsProvider theme={siteTheme} forceColorScheme={COLOR_SCHEME}>
      {children}
    </GdsProvider>
  );
}
