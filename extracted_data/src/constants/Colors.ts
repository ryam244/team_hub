/**
 * Design System - Colors
 * Based on UI mockup design tokens
 */

const tintColorLight = "#135bec";
const tintColorDark = "#4d8af0";

export const Colors = {
  // Primary
  primary: "#135bec",
  primaryLight: "#4d8af0",
  primaryDark: "#0d47a1",

  // Backgrounds
  backgroundLight: "#f6f6f8",
  backgroundDark: "#101622",

  // Surface (Cards, Modals)
  surfaceLight: "#ffffff",
  surfaceDark: "#1a1f2e",

  // Text
  textPrimaryLight: "#111318",
  textPrimaryDark: "#ffffff",
  textSecondaryLight: "#616f89",
  textSecondaryDark: "#9ca3af",
  textMutedLight: "#9ca3af",
  textMutedDark: "#6b7280",

  // Borders
  borderLight: "#e5e7eb",
  borderDark: "#374151",

  // Status Colors
  success: "#22c55e",
  successLight: "#dcfce7",
  warning: "#f59e0b",
  warningLight: "#fef3c7",
  error: "#ef4444",
  errorLight: "#fee2e2",
  live: "#ef4444",

  // Team Colors (examples)
  teamOrange: "#f97316",
  teamYellow: "#facc15",
  teamRed: "#dc2626",
  teamBlue: "#3b82f6",

  // Themed colors helper
  light: {
    text: "#111318",
    textSecondary: "#616f89",
    background: "#f6f6f8",
    surface: "#ffffff",
    border: "#e5e7eb",
    tint: tintColorLight,
    tabIconDefault: "#9ca3af",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ffffff",
    textSecondary: "#9ca3af",
    background: "#101622",
    surface: "#1a1f2e",
    border: "#374151",
    tint: tintColorDark,
    tabIconDefault: "#6b7280",
    tabIconSelected: tintColorDark,
  },
} as const;

export type ColorScheme = "light" | "dark";

export function getColors(scheme: ColorScheme) {
  return Colors[scheme];
}
