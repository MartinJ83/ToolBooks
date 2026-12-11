import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import Card from "./Card";
import Circles from "./Circles";
import type { Item } from "../types/user";
import { getSubtitle } from "../utils/getSubtitle";
import { strings } from "../screens/strings";

type Props = {
  item: Item;
  onOpen?: () => void; // runs when the card (or the › circle) is tapped
  onEdit?: () => void; // runs when the ✏️ circle is tapped; also the card, when there's no onOpen
};

// Shown when an item has no photo: an emoji for its category.
const CATEGORY_EMOJI: Record<Item["category"], string> = {
  book: strings.emoji.books,
  tool: strings.emoji.wrench,
  clothes: strings.emoji.tShirt,
};

const CardsOfItems = ({ item, onOpen, onEdit }: Props) => {
  const subtitle = getSubtitle(item);

  return (
    // The whole card opens the item, a bigger target than the small › button.
    <Pressable onPress={onOpen ?? onEdit} style={({ pressed }) => pressed && styles.pressed}>
      <Card style={styles.container}>
        {item.imageUrls.length > 0 ? (
          <Image source={{ uri: item.imageUrls[0] }} style={styles.thumbnail} />
        ) : (
          <View style={[styles.thumbnail, styles.placeholder]}>
            <Text style={styles.placeholderEmoji}>{CATEGORY_EMOJI[item.category]}</Text>
          </View>
        )}
        <View style={styles.detailsContainer}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.subtitle} numberOfLines={3}>{subtitle}</Text>
        </View>
        <View style={styles.actions}>
          {/* Only the buttons that have something to do are shown */}
          {onEdit && <Circles icon={<Text style={styles.editIcon}>{strings.emoji.edit}</Text>} onPress={onEdit} size={38} />}
          {onOpen && <Circles icon={<Text style={styles.openIcon}>{strings.emoji.chevron}</Text>} onPress={onOpen} size={38} />}
        </View>
      </Card>
    </Pressable>
  );
};

export default CardsOfItems;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
  },
  pressed: {
    opacity: 0.8,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  placeholder: {
    backgroundColor: colors.surfaceRaised,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderEmoji: {
    fontSize: 26,
  },
  detailsContainer: {
    flex: 1, // takes the space between picture and buttons
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 3,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  openIcon: {
    fontSize: 24,
    lineHeight: 26,
    color: colors.text,
  },
  editIcon: {
    fontSize: 17,
    color: colors.text,
  },
});
