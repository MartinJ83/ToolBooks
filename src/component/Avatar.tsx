import { Image, StyleSheet, Text, View } from "react-native";
import type { User } from "../types/user";
import { colors } from "../theme/colors";

// Muted background colours for people without a photo.
const AVATAR_COLORS = ["#2C5A44", "#5A4A2C", "#2C3F5A", "#5A2C3F", "#3F5A2C", "#4A2C5A"];

// The same person always gets the same colour: add up the letters of their id.
const colorFor = (id: string) =>
  AVATAR_COLORS[[...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % AVATAR_COLORS.length];

// "Anna Svensson" → "AS"
const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

type Props = {
  user: User;
  size?: number; // width and height in px, default 40
};

// A person's round photo, or their initials on a coloured circle.
const Avatar = ({ user, size = 40 }: Props) => {
  const circle = { width: size, height: size, borderRadius: size / 2 };

  if (user.avatarUri) {
    return <Image source={{ uri: user.avatarUri }} style={circle} />;
  }
  return (
    <View style={[styles.initials, circle, { backgroundColor: colorFor(user.id) }]}>
      <Text style={[styles.text, { fontSize: size * 0.36 }]}>{initialsOf(user.name)}</Text>
    </View>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  initials: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontWeight: "700",
    color: colors.text,
  },
});
