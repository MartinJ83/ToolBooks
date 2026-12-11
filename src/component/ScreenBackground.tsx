import { FC, ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Defs, G, LinearGradient, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { colors } from "../theme/colors";
import { strings } from "../screens/strings";

interface ScreenBackgroundProps {
  children: ReactNode;
  brand?: boolean; // true = show the ToolBooks logo clearly (login); false = faint, so lists stay readable
}

// The logo mark: a stack of books with a wrench on top (same drawing as the old background image).
// `scale` makes it bigger without blurring (it's a drawing, not a picture), e.g. 2 = 112 × 84.
export const LogoMark = ({ scale = 1 }: { scale?: number }) => (
  <Svg width={56 * scale} height={42 * scale} viewBox="0 0 56 42">
    <Rect x={0} y={30} width={56} height={12} rx={3} fill={colors.destructive} />
    <Rect x={5} y={17} width={46} height={12} rx={3} fill={colors.destructive} opacity={0.65} />
    <Rect x={6} y={34} width={3} height={4} fill="#FFFFFF" />
    <Rect x={47} y={34} width={3} height={4} fill="#FFFFFF" />
    <G rotation={-8} origin="28, 9">
      <Rect x={8} y={6.5} width={36} height={5} rx={2.5} fill="#D9D9D9" />
      <Path d="M43 1.5a7.5 7.5 0 1 0 0 15l-1-4.5h6v-6h-6z" fill="#D9D9D9" />
    </G>
  </Svg>
);

// Green background for every page: a dark green gradient with a soft green glow on the right,
// and the ToolBooks logo near the bottom. Drawn in code (react-native-svg) instead of an image,
// so the colours come from the theme and are easy to change.
const ScreenBackground: FC<ScreenBackgroundProps> = ({ children, brand = false }) => {
  return (
    <View style={styles.container}>
      {/* viewBox 0–100 + preserveAspectRatio="none" stretches the drawing to any screen size */}
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 100 100" preserveAspectRatio="none">
        <Defs>
          {/* top → bottom: lighter green → almost black green */}
          <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.background} />
            <Stop offset="1" stopColor={colors.backgroundEnd} />
          </LinearGradient>
          {/* A soft circle of green light that fades out to transparent. Kept away from the top
              edge (centre at 55, radius 50), so the page meets the plain header without a line. */}
          <RadialGradient id="glow" cx="100" cy="55" r="50" gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor={colors.glow} stopOpacity={0.22} />
            <Stop offset="1" stopColor={colors.glow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height="100" fill="url(#fade)" />
        <Rect x="0" y="0" width="100" height="100" fill="url(#glow)" />
      </Svg>

      {/* Logo near the bottom; faint on inside pages so it doesn't compete with the content */}
      <View style={[styles.logo, !brand && styles.faint]} pointerEvents="none">
        <LogoMark />
        <Text style={styles.logoText}>
          <Text style={styles.logoTool}>{strings.categories.tool}</Text>
          <Text style={styles.logoBooks}>{strings.categories.book}</Text>
        </Text>
      </View>

      {children}
    </View>
  );
};

export default ScreenBackground;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, // shown for a split second before the drawing appears
  },
  logo: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: "9%",
    alignItems: "center", // centres the logo horizontally
  },
  faint: {
    opacity: 0.15,
  },
  logoText: {
    fontSize: 40,
    fontWeight: "700",
    letterSpacing: -0.5,
    marginTop: 6,
  },
  logoTool: {
    color: colors.logoGreen, // a lighter green than the buttons so it stands out on the green background
  },
  logoBooks: {
    color: colors.destructive,
  },
});
