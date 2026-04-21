import { ColorSchemeName } from "react-native";

const palette = {
  cream: "#f4efe7",
  parchment: "#fbf7f0",
  sand: "#e9dfd0",
  terracotta: "#c96d4b",
  clay: "#8c4b33",
  sage: "#7a9a87",
  pine: "#26413c",
  gold: "#c79b4b",
  ink: "#1f1d1a",
  smoke: "#645e54",
  mist: "#ece7df",
  midnight: "#13201e",
  slate: "#213330",
  cloud: "#f8f5ef",
  frost: "#d8ded8"
};

export function getTheme(colorScheme: ColorSchemeName) {
  const isDark = colorScheme === "dark";

  return {
    isDark,
    background: isDark ? palette.midnight : palette.cream,
    backgroundAlt: isDark ? palette.slate : palette.parchment,
    surface: isDark ? "rgba(248, 245, 239, 0.08)" : "rgba(255, 255, 255, 0.72)",
    surfaceStrong: isDark ? "rgba(248, 245, 239, 0.12)" : "rgba(255, 255, 255, 0.92)",
    border: isDark ? "rgba(248, 245, 239, 0.12)" : "rgba(38, 65, 60, 0.08)",
    text: isDark ? palette.cloud : palette.ink,
    textMuted: isDark ? palette.frost : palette.smoke,
    accent: palette.terracotta,
    accentMuted: isDark ? "rgba(201, 109, 75, 0.16)" : "rgba(201, 109, 75, 0.12)",
    success: palette.sage,
    warning: palette.gold,
    highPriority: palette.terracotta,
    mediumPriority: palette.gold,
    lowPriority: palette.sage,
    shadow: isDark ? "#000000" : "#6e5842"
  };
}

