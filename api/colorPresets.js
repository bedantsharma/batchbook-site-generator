const COLOR_PRESETS = {
  indigo: { primary: "#3730A3", accent: "#6366F1", background: "#F5F5FF" },
  teal: { primary: "#0F766E", accent: "#14B8A6", background: "#F0FDFA" },
  maroon: { primary: "#9F1239", accent: "#E11D48", background: "#FFF1F2" },
  forest: { primary: "#166534", accent: "#22C55E", background: "#F0FDF4" },
  slate: { primary: "#1E293B", accent: "#475569", background: "#F8FAFC" },
  amber: { primary: "#92400E", accent: "#F59E0B", background: "#FFFBEB" },
  plum: { primary: "#6B21A8", accent: "#A855F7", background: "#FAF5FF" },
  ocean: { primary: "#075985", accent: "#0EA5E9", background: "#F0F9FF" },
  terracotta: { primary: "#9A3412", accent: "#EA580C", background: "#FFF7ED" },
  "charcoal-gold": { primary: "#292524", accent: "#CA8A04", background: "#FAFAF9" },
};

const DEFAULT_PRESET = COLOR_PRESETS.indigo;

module.exports = { COLOR_PRESETS, DEFAULT_PRESET };
