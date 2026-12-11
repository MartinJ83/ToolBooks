// Dark green theme built on the logo's colours: green "Tool" and pink "Books".
export const colors = {
  // Actions
  primary: "#2FBF71", // Login, Create, Save, Approve: the logo's green
  onPrimary: "#06120D", // text/icons on top of primary (dark text reads better on bright green)
  secondary: "#1F3A2D", // Close, Cancel: quiet button, a shade lighter than the cards
  destructive: "#F2545B", // Delete, Log out, Decline: the logo's pink-red
  link: "#5BD69A",
  facebook: "#1877F2", // Facebook's own blue, for the "Continue with Facebook" button

  // Feedback
  error: "#FF6B70",
  warning: "#F2B84B", // e.g. "Pending",

  //Overlays
  overlayOut: "rgba(0,0,0,0.6)",
  logoGreen: "#4ADE80",

  // Text
  text: "#F2F7F4", // main text
  textMuted: "#A7BDB1", // labels, secondary info (grey with a hint of green)
  textDark: "#06120D", // text on light backgrounds
  textSecondary: "#7F988B", // least important info
  placeholderText: "#6E8A7C",

  // Surfaces (darkest → lightest)
  background: "#0B1F16", // page background, top of the green gradient (also the header colour)
  backgroundEnd: "#04100A", // bottom of the green gradient
  glow: "#2FBF71", // soft green light in the top corner of the background
  surface: "#12291E", // cards, drawer
  surfaceRaised: "#1A3628", // inputs, round buttons, things on top of cards
  border: "#25463A", // thin lines around cards and inputs
  shadow: "#000000",

  // Inputs
  inputBackground: "#12291E",
} as const;



// A see-through version of a "#RRGGBB" colour, e.g. for soft status badge backgrounds.
// opacity 0–1 → two hex digits appended (alpha).
export const withOpacity = (hex: string, opacity: number) =>
  hex + Math.round(opacity * 255).toString(16).padStart(2, "0");
