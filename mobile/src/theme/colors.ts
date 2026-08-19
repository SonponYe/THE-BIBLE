// Bold, black, monochrome palette — every tone is a shade of black through white.
// No hue-based accent: emphasis comes from lightness/contrast only.
export const colors = {
  bg: "#121110",
  surface1: "#1C1A18",
  surface2: "#242220",
  surface3: "#302D2A",
  border: "#3E3A36",
  borderSoft: "rgba(62, 58, 54, 0.35)",

  textPrimary: "#F5F2EE",
  textSecondary: "#B8B2AB",
  textMuted: "#7A746D",

  accent: "#EDE8E2",
  accentStrong: "#D6D0C8",
  accentSoft: "rgba(237, 232, 226, 0.12)",
  accentSoft2: "rgba(237, 232, 226, 0.22)",
  accentText: "#17140F",
} as const;

export type ColorToken = keyof typeof colors;
