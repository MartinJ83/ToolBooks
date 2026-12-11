import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePathname } from "expo-router";
import AppButton from "./AppButton";
import { colors, withOpacity } from "../theme/colors";
import { strings } from "../screens/strings";

type HelpKey = keyof typeof strings.help.pages;

// Which help text belongs to which page address.
const HELP_FOR_PATH: Record<string, HelpKey> = {
  "/": "home",
  "/items": "items",
  "/add-item": "addItem",
  "/edit-item": "editItem",
  "/loans": "loans",
  "/loan-requests": "loanRequests",
  "/groups": "groups",
  "/group-items": "groupItems",
  "/profile": "profile",
};

// "/group/g1" (one group's page) → "group"; unknown pages fall back to Home's help.
const helpKeyFor = (path: string): HelpKey =>
  path.startsWith("/group/") ? "group" : HELP_FOR_PATH[path] ?? "home";

// The ? in the top right corner of every menu page. Tap it → a card with tips for the open page.
const HelpButton = () => {
  const pathname = usePathname(); // e.g. "/loans"
  const [open, setOpen] = useState(false);
  const help = strings.help.pages[helpKeyFor(pathname)];

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={strings.help.button}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons name="help-circle-outline" size={26} color={colors.textMuted} />
      </Pressable>

      {/* Card in the middle of a darkened screen. Tap outside the card (or Got it) to close. */}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          {/* Taps on the card itself don't close it */}
          <Pressable style={styles.card} onPress={() => {}}>
            <View style={styles.header}>
              <View style={styles.badge}>
                <Ionicons name="help" size={20} color={colors.primary} />
              </View>
              <Text style={styles.title}>{help.title}</Text>
            </View>

            <ScrollView style={styles.tips} showsVerticalScrollIndicator={false}>
              {help.tips.map((tip) => (
                <View key={tip} style={styles.tip}>
                  <View style={styles.dot} />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </ScrollView>

            <AppButton title={strings.help.gotIt} onPress={() => setOpen(false)} />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

export default HelpButton;

const styles = StyleSheet.create({
  button: {
    marginRight: 16,
  },
  pressed: {
    opacity: 0.6,
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.overlayOut,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 20,
    maxHeight: "80%", // long help scrolls inside the card
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: withOpacity(colors.primary, 0.16),
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },
  tips: {
    marginBottom: 20,
  },
  tip: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 8, // lines up with the first line of text
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
  },
});
