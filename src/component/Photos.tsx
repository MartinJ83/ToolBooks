import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { askForPhoto } from "../utils/askForPhoto";
import { colors, withOpacity } from "../theme/colors";
import { strings } from "../screens/strings";

type Props = {
  imageUris: string[]; // the photos added so far, the first one is the cover
  onChange: (uris: string[]) => void; // runs with the new list after adding or removing
  max: number; // the "+ Add photo" tile disappears at this many
};

const COLUMNS = 2; // squares per row
const GAP = 10; // space between squares

// A grid of photo thumbnails, each with ✕ to remove it, and a tile to add one more.
const Photos = ({ imageUris, onChange, max }: Props) => {
  const isFull = imageUris.length >= max;
  // Exact square size in px, worked out from the grid's measured width
  // (a % width + aspectRatio doesn't give a reliable square in a wrapping row).
  const [tileSize, setTileSize] = useState(0);
  const tileStyle = { width: tileSize, height: tileSize };

  // Camera or library → the new photo goes to the end of the list
  const handleAdd = () => askForPhoto((uri) => onChange([...imageUris, uri]));

  // filter keeps every photo except the one at this position
  const handleRemove = (index: number) => onChange(imageUris.filter((_, i) => i !== index));

  return (
    <View style={styles.container}>
      <View
        style={styles.grid}
        // onLayout runs once the grid has a size: split its width into COLUMNS squares
        onLayout={(e) => setTileSize((e.nativeEvent.layout.width - GAP * (COLUMNS - 1)) / COLUMNS)}
      >
        {imageUris.map((uri, index) => (
          <View key={uri} style={[styles.tile, tileStyle]}>
            <Image source={{ uri }} style={styles.image} />
            <Pressable
              onPress={() => handleRemove(index)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={strings.photo.remove}
              style={styles.remove}
            >
              <Ionicons name="close" size={16} color={colors.text} />
            </Pressable>
          </View>
        ))}

        {!isFull && (
          <Pressable
            onPress={handleAdd}
            accessibilityRole="button"
            style={({ pressed }) => [styles.tile, tileStyle, styles.addTile, pressed && styles.pressed]}
          >
            <Ionicons name="add" size={36} color={colors.primary} />
            <Text style={styles.addText}>{strings.photo.add}</Text>
          </Pressable>
        )}
      </View>

      {/* e.g. "2 of 5 photos", or a note when the limit is reached */}
      <Text style={styles.count}>
        {isFull ? strings.photo.maxReached(max) : strings.photo.count(imageUris.length, max)}
      </Text>
    </View>
  );
};

export default Photos;

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap", // COLUMNS per row, then a new row
    gap: GAP,
  },
  tile: {
    // width and height come from tileStyle
    borderRadius: 12,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  // Small round ✕ in the top-right corner of a photo
  remove: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.overlayOut,
    alignItems: "center",
    justifyContent: "center",
  },
  addTile: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.primary,
    backgroundColor: withOpacity(colors.primary, 0.08),
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  pressed: {
    opacity: 0.6,
  },
  addText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  count: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
