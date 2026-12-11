import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import AppButton from "../component/AppButton";
import Card from "../component/Card";
import Circles from "../component/Circles";
import Screen from "../component/Screen";
import { useAuth } from "../context/AuthContext";
import type { User } from "../types/user";
import { askForPhoto } from "../utils/askForPhoto";
import { colors, withOpacity } from "../theme/colors";
import EditProfile from "./EditProfile";
import { strings } from "./strings";
import AppModal from "../component/AppModal";

type Props = { user: User };

// Your own profile: photo, name and contact details, with an Edit profile button.
const ProfileItems = ({ user }: Props) => {
  const { updateUser } = useAuth();
  const [editing, setEditing] = useState(false); // is the Edit profile pop-up open?

  // Tap the circle → camera or library → the picture replaces the silhouette.
  // [1, 1] = square crop, so it fits the circle.
  const handlePickAvatar = () =>
    askForPhoto((uri) => updateUser({ ...user, avatarUri: uri }), {
      title: strings.profile.photoTitle,
      aspect: [1, 1],
    });

  // Saved from the pop-up: store it (the menu and this page update) and close.
  const handleSave = (updated: User) => {
    updateUser(updated);
    setEditing(false);
  };

  return (
    <Screen text={strings.profile.title}>
      {/* Big round photo in the middle, name underneath */}
      <View style={styles.header}>
        <Circles
          size={104}
          color={withOpacity(colors.primary, 0.14)}
          icon={
            user.avatarUri ? (
              <Image source={{ uri: user.avatarUri }} style={styles.avatar} />
            ) : (
              <Text style={styles.icon}>{strings.emoji.silhouette}</Text>
            )
          }
          onPress={handlePickAvatar}
        />
        <Pressable onPress={handlePickAvatar} hitSlop={8}>
          <Text style={styles.changePhoto}>
            {user.avatarUri ? strings.profile.changePhoto : strings.profile.addPhoto}
          </Text>
        </Pressable>
        <Text style={styles.name}>{user.name}</Text>
      </View>

      {/* Contact details, shown as information. Change them with Edit profile. */}
      <Card style={styles.contactCard}>
        <InfoRow emoji={strings.emoji.phone} label={strings.profile.phone} value={user.phoneNumber} />
        <View style={styles.divider} />
        <InfoRow emoji={strings.emoji.envelope} label={strings.profile.email} value={user.email} />
        <View style={styles.divider} />
        <InfoRow emoji={strings.emoji.pin} label={strings.profile.address} value={user.address} />
      </Card>

      <View style={styles.editButton}>
        <AppButton title={strings.profile.editButton} onPress={() => setEditing(true)} color={colors.surfaceRaised} />
      </View>

      {/* The edit form slides up as a pop-up */}
      <AppModal visible={editing} onClose={() => setEditing(false)}>
        <EditProfile user={user} onSave={handleSave} onClose={() => setEditing(false)} />
      </AppModal>
    </Screen>
  );
};

type InfoRowProps = { emoji: string; label: string; value: string };

// One line: icon, small label with the value under it.
const InfoRow = ({ emoji, label, value }: InfoRowProps) => (
  <View style={styles.row}>
    <View style={styles.rowIcon}>
      <Text style={styles.rowEmoji}>{emoji}</Text>
    </View>
    <View style={styles.rowText}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue} numberOfLines={1}>{value || strings.profile.emptyValue}</Text>
    </View>
  </View>
);

export default ProfileItems;

const styles = StyleSheet.create({
  header: {
    alignItems: "center", // centres photo, link and name horizontally (flexDirection is column)
    marginTop: 24,
    marginBottom: 24,
  },
  icon: {
    fontSize: 48, // about half the circle's size
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  changePhoto: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.link,
    marginTop: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    marginTop: 12,
  },
  contactCard: {
    padding: 0, // rows have their own padding
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.surfaceRaised,
    alignItems: "center",
    justifyContent: "center",
  },
  rowEmoji: {
    fontSize: 17,
  },
  rowText: {
    flex: 1, // lets long values shrink and get "…"
  },
  rowLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  rowValue: {
    fontSize: 16,
    color: colors.text,
    marginTop: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginLeft: 62, // starts under the text, not under the icon
  },
  editButton: {
    marginTop: 20,
  },
});
