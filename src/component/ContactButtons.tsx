import { Alert, Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { User } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "../screens/strings";

type IconName = keyof typeof Ionicons.glyphMap;

// The phone's maps app with the address searched: Apple Maps on iPhone, the default map app on Android.
const mapUrl = (address: string) => {
  const query = encodeURIComponent(address);
  return Platform.OS === "ios" ? `http://maps.apple.com/?q=${query}` : `geo:0,0?q=${query}`;
};

// Opens the phone app, mail app or maps. Shows a message if the phone can't, e.g. no phone app on a simulator.
const open = (url: string) =>
  Linking.openURL(url).catch(() => Alert.alert(strings.contact.failedTitle, strings.contact.failed));

type Contact = { key: string; icon: IconName; label: string; value: string; url: string };

// Call, E-mail and Map buttons for the other person on a loan, to arrange pick-up and return.
// A button is left out if that detail is missing, e.g. no phone number in their profile.
const ContactButtons = ({ person }: { person: User }) => {
  const phone = person.phoneNumber.replace(/[^\d+]/g, ""); // "070-123 45 67" → "0701234567"
  const address = person.address.trim();
  const contacts: Contact[] = [
    { key: "call", icon: "call-outline", label: strings.contact.call, value: phone, url: `tel:${phone}` },
    { key: "email", icon: "mail-outline", label: strings.contact.email, value: person.email, url: `mailto:${person.email}` },
    { key: "map", icon: "map-outline", label: strings.contact.map, value: address, url: mapUrl(address) },
  ];
  const available = contacts.filter((c) => c.value !== ""); // only details they've filled in

  if (available.length === 0) return null;

  return (
    <View style={styles.row}>
      {available.map((c) => (
        <Pressable
          key={c.key}
          onPress={() => open(c.url)}
          accessibilityRole="button"
          accessibilityLabel={`${c.label} ${person.name}`}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Ionicons name={c.icon} size={18} color={colors.link} />
          <Text style={styles.label}>{c.label}</Text>
        </Pressable>
      ))}
    </View>
  );
};

export default ContactButtons;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  button: {
    flex: 1, // the buttons share the width equally
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.surfaceRaised,
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.link,
  },
});
