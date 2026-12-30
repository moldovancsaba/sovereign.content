import {
  gdsEditorialPublicTheme,
  getGdsThemePresetDocument,
  resolveGdsFontLane,
} from "@sovereignsquad/gds-theme/server";

/** Every brand choice of the site: the default GDS preset with the editorial serif headings, light only. */
export const COLOR_SCHEME = "light";

export const siteTheme = gdsEditorialPublicTheme;

export const presetDocument = getGdsThemePresetDocument("default", { colorScheme: COLOR_SCHEME });

/** Violet of the primary buttons, for the generated card artwork. */
export const artworkColors = {
  primary: "var(--mantine-color-violet-7)",
  accent: "var(--mantine-color-violet-9)",
};

/** The GDS stylesheet loads the text font; the page links the heading font. */
export const headingFontStylesheetUrl = resolveGdsFontLane("instrument-serif").cssImportUrl;
