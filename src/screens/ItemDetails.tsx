// 1. external packages
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
// 2. components, hooks
import Screen from "../component/Screen";
// 3. data, types, styles, texts
import type { Item } from "../types/user";
import { colors } from "../theme/colors";
import { getSubtitle } from "../utils/getSubtitle";
import { strings } from "./strings";

type Props = {
  item: Item;
  onClose: () => void;
};

const ItemDetails = ({ item, onClose }: Props) => {
  // Each photo is as wide as the page content (screen width minus Screen's 20px padding each side)
  const photoWidth = useWindowDimensions().width - 40;

  return (
    <Screen text={item.name} onClose={onClose}>
      <View style={styles.details}>
        {/* Swipe sideways to see the next photo */}
        {item.imageUrls.length > 0 && (
          <ScrollView
            horizontal
            pagingEnabled // stops on one whole photo at a time
            showsHorizontalScrollIndicator={false}
            style={styles.photos}
          >
            {item.imageUrls.map((uri) => (
              <Image key={uri} source={{ uri }} style={[styles.image, { width: photoWidth }]} />
            ))}
          </ScrollView>
        )}
        {item.imageUrls.length > 1 && (
          <Text style={styles.mutedText}>{strings.itemDetails.photoCount(item.imageUrls.length)}</Text>
        )}
        <Text style={styles.text}>{getSubtitle(item)}</Text>
        <Text style={styles.mutedText}>{strings.itemDetails.addedAt(item.addedAt)}</Text>
      </View>
    </Screen>
  );
};

export default ItemDetails;

const styles = StyleSheet.create({
  details: {
    marginTop: 24,
    gap: 12,
  },
  photos: {
    borderRadius: 10, // rounds the corners of the whole photo strip
  },
  image: {
    aspectRatio: 4 / 3,
  },
  text: {
    fontSize: 16,
    color: colors.text,
  },
  mutedText: {
    fontSize: 14,
    color: colors.textMuted,
  },
});
