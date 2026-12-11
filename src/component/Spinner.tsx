import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { colors } from "../theme/colors";
import { strings } from "../screens/strings";

type Props = {
  size?: number; // width and height of the outer ring in px, default 64
  label?: string | null; // text under the rings; null hides it. Default "Loading…"
};

// One ring with a gap: a circle whose stroke is only drawn for `part` of the way round.
const Arc = ({ size, stroke, color, part }: { size: number; stroke: number; color: string; part: number }) => {
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  return (
    <Svg width={size} height={size}>
      {/* faint full track behind the arc */}
      <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeOpacity={0.15} strokeWidth={stroke} fill="none" />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round" // rounded ends
        strokeDasharray={`${circumference * part} ${circumference}`} // draw `part`, then a gap
        fill="none"
      />
    </Svg>
  );
};

// Two rings in the logo's colours spinning opposite ways, with a softly pulsing dot in the middle.
// Runs on the UI thread (Reanimated), so it stays smooth even while JavaScript is busy.
const Spinner = ({ size = 64, label = strings.common.loading }: Props) => {
  const spin = useSharedValue(0); // 0 → 1, over and over
  const pulse = useSharedValue(0.6);

  useEffect(() => {
    spin.value = withRepeat(withTiming(1, { duration: 1100, easing: Easing.linear }), -1); // -1 = forever
    pulse.value = withRepeat(
      withSequence(withTiming(1, { duration: 550 }), withTiming(0.6, { duration: 550 })),
      -1
    );
  }, [spin, pulse]);

  const outerStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value * 360}deg` }] }));
  const innerStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${-spin.value * 540}deg` }] })); // faster, other way
  const dotStyle = useAnimatedStyle(() => ({ opacity: pulse.value, transform: [{ scale: pulse.value }] }));

  const inner = size * 0.62;
  const dot = size * 0.16;

  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityLabel={label ?? strings.common.loading}>
      <View style={{ width: size, height: size }}>
        <Animated.View style={[StyleSheet.absoluteFill, outerStyle]}>
          <Arc size={size} stroke={size * 0.08} color={colors.primary} part={0.7} />
        </Animated.View>
        <Animated.View style={[styles.center, innerStyle]}>
          <Arc size={inner} stroke={size * 0.07} color={colors.destructive} part={0.45} />
        </Animated.View>
        <View style={styles.center}>
          <Animated.View style={[{ width: dot, height: dot, borderRadius: dot / 2 }, styles.dot, dotStyle]} />
        </View>
      </View>
      {label !== null && <Text style={styles.label}>{label}</Text>}
    </View>
  );
};

export default Spinner;

const styles = StyleSheet.create({
  container: {
    flex: 1, // fills the page, so the rings sit in the middle
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    paddingBottom: 60, // a little above the true middle looks more centred
  },
  center: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    backgroundColor: colors.link,
  },
  label: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});
