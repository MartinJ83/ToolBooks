import { useRef, useState, type ComponentProps } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppButton from "./AppButton";
import { LogoMark } from "./ScreenBackground";
import { colors, withOpacity } from "../theme/colors";
import { strings } from "../screens/strings";

type IconName = ComponentProps<typeof Ionicons>["name"];

// Picture for each slide, in the same order as strings.tutorial.slides.
// null = the ToolBooks logo; the others are the same icons as in the menu rail.
const SLIDE_ART: { icon: IconName | null; color: string }[] = [
  { icon: null, color: colors.primary },
  { icon: "add-circle", color: colors.primary },
  { icon: "people", color: colors.link },
  { icon: "swap-horizontal", color: colors.warning },
  { icon: "help-circle", color: colors.destructive },
];

type Props = {
  visible: boolean;
  onDone: () => void; // Skip or Get started
};

// Full-screen tour: swipe (or tap Next) through a few slides about the app.
const Tutorial = ({ visible, onDone }: Props) => (
  <Modal visible={visible} animationType="fade" onRequestClose={onDone}>
    {/* A Modal is its own window, so it needs its own safe-area info (notch, home bar) */}
    <SafeAreaProvider>
      <Slides onDone={onDone} />
    </SafeAreaProvider>
  </Modal>
);

const Slides = ({ onDone }: { onDone: () => void }) => {
  const { width } = useWindowDimensions(); // one slide = one screen width
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [index, setIndex] = useState(0);
  const slides = strings.tutorial.slides;
  const isLast = index === slides.length - 1;

  // After a swipe: which slide are we on?
  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) =>
    setIndex(Math.round(e.nativeEvent.contentOffset.x / width));

  const handleNext = () => {
    if (isLast) return onDone();
    scrollRef.current?.scrollTo({ x: (index + 1) * width, animated: true });
    setIndex(index + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Skip, top right (hidden on the last slide, where Get started does the same) */}
      <View style={styles.top}>
        <Text style={styles.step}>{strings.tutorial.step(index + 1, slides.length)}</Text>
        {!isLast && (
          <Pressable onPress={onDone} hitSlop={10} accessibilityRole="button">
            <Text style={styles.skip}>{strings.tutorial.skip}</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled // stops exactly on a slide
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
      >
        {slides.map((slide, i) => {
          const art = SLIDE_ART[i];
          return (
            <View key={slide.title} style={[styles.slide, { width }]}>
              <View style={[styles.art, { backgroundColor: withOpacity(art.color, 0.14) }]}>
                {art.icon ? <Ionicons name={art.icon} size={72} color={art.color} /> : <LogoMark scale={1.8} />}
              </View>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.text}>{slide.text}</Text>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.bottom}>
        {/* Dots: the current one is a longer green bar */}
        <View style={styles.dots}>
          {slides.map((slide, i) => (
            <View key={slide.title} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <AppButton title={isLast ? strings.tutorial.start : strings.tutorial.next} onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
};

export default Tutorial;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 8,
    height: 44,
  },
  step: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: "600",
  },
  skip: {
    color: colors.link,
    fontSize: 16,
    fontWeight: "600",
  },
  slide: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  art: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 36,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 14,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 24,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
});
