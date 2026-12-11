import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { LogoMark } from "./ScreenBackground";
import Spinner from "./Spinner";
import { colors } from "../theme/colors";
import { strings } from "../screens/strings";

const SHOW_MS = 1100; // how long the logo stays before fading away
const FADE_MS = 350;

type Props = { onDone: () => void }; // called when it has faded out, so it can be removed

// Full-screen ToolBooks logo shown right after logging in. It covers the switch from the login
// page to Home (which would otherwise flash white), then fades out to reveal Home underneath.
const LoginSplash = ({ onDone }: Props) => {
  const logo = useSharedValue(0); // 0 → 1: logo grows and fades in
  const cover = useSharedValue(1); // 1 → 0: the whole splash fades out at the end

  useEffect(() => {
    logo.value = withTiming(1, { duration: 450, easing: Easing.out(Easing.back(1.6)) }); // small bounce
    cover.value = withDelay(SHOW_MS, withTiming(0, { duration: FADE_MS }));
    const timer = setTimeout(onDone, SHOW_MS + FADE_MS); // remove it once it's invisible
    return () => clearTimeout(timer);
  }, [logo, cover, onDone]);

  const coverStyle = useAnimatedStyle(() => ({ opacity: cover.value }));
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logo.value,
    transform: [{ scale: 0.8 + logo.value * 0.2 }],
  }));

  return (
    // Drawn on top of everything; taps are blocked while it's showing
    <Animated.View style={[styles.cover, coverStyle]}>
      <Animated.View style={[styles.center, logoStyle]}>
        <LogoMark scale={2} />
        <Text style={styles.wordmark}>
          <Text style={styles.tool}>{strings.categories.tool}</Text>
          <Text style={styles.books}>{strings.categories.book}</Text>
        </Text>
      </Animated.View>
      <View style={styles.spinner}>
        <Spinner size={36} label={null} />
      </View>
    </Animated.View>
  );
};

export default LoginSplash;

const styles = StyleSheet.create({
  cover: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.background, // same dark green as the pages, never white
    alignItems: "center",
    justifyContent: "center",
  },
  center: {
    alignItems: "center",
  },
  wordmark: {
    fontSize: 48,
    fontWeight: "800",
    letterSpacing: -1,
    marginTop: 12,
  },
  tool: {
    color: colors.logoGreen, // same light green as the logo on the login page
  },
  books: {
    color: colors.destructive,
  },
  spinner: {
    position: "absolute",
    bottom: "12%",
    height: 60,
  },
});
