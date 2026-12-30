import type { Metadata } from "next";
import { getGdsAppearanceScript } from "@sovereignsquad/gds-theme/server";
import { Providers } from "./providers";
import { SiteDocsShell } from "@/components/SiteDocsShell";
import { COLOR_SCHEME, headingFontStylesheetUrl, presetDocument } from "@/theme/site";
import "@sovereignsquad/gds/styles.css";

export const metadata: Metadata = {
  title: {
    default: "Sovereign Content",
    template: "%s · Sovereign Content",
  },
  description:
    "Single source of truth for sovereign agentic content systems — transfer knowledge so any project can improve and deliver catalogue content autonomously.",
  metadataBase: new URL("https://sovereigncontent.messmass.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...presetDocument.htmlAttributes} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: getGdsAppearanceScript({ forceColorScheme: COLOR_SCHEME }),
          }}
        />
        <style dangerouslySetInnerHTML={{ __html: presetDocument.css }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {headingFontStylesheetUrl ? <link rel="stylesheet" href={headingFontStylesheetUrl} /> : null}
      </head>
      <body>
        <Providers>
          <SiteDocsShell>{children}</SiteDocsShell>
        </Providers>
      </body>
    </html>
  );
}
