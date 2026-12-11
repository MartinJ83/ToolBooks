// 1. external packages
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
// 2. components, hooks
import Chip from "../component/Chip";
import Field from "../component/Field";
import ItemForm from "../component/ItemForm";
import Photos from "../component/Photos";
import Screen from "../component/Screen";
// 3. data, types, styles, texts
import { createEmptyItem, MAX_PHOTOS } from "../data/items";
import { CATEGORIES } from "../types/user";
import type { Category, Item } from "../types/user";
import { strings } from "./strings";

type Props = {
  ownerId: string;
  onAdd: (item: Item) => void;
  onClose?: () => void; // optional: no Close button when opened from the drawer
};

const AddNewItems = ({ ownerId, onAdd, onClose }: Props) => {
  const [category, setCategory] = useState<Category>("book");
  const [imageUris, setImageUris] = useState<string[]>([]); // kept when the category changes

  return (
    <Screen text={strings.common.title} onClose={onClose}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
      >
        <Field label={strings.common.category}>
          <View style={styles.categories}>
            {CATEGORIES.map((c) => (
              <Chip
                key={c.value}
                label={c.label}
                selected={category === c.value}
                onPress={() => setCategory(c.value)}
              />
            ))}
          </View>
        </Field>
        <Field label={strings.photo.label}>
          <Photos imageUris={imageUris} onChange={setImageUris} max={MAX_PHOTOS} />
        </Field>
        {/* key={category}: a new category starts a fresh, empty form */}
        <ItemForm
          key={category}
          item={{ ...createEmptyItem(category, ownerId), imageUrls: imageUris }}
          submitLabel={strings.common.addButton}
          onSubmit={onAdd}
        />
      </ScrollView>
    </Screen>
  );
};

export default AddNewItems;

const styles = StyleSheet.create({
  content: {
    marginTop: 24,
    gap: 20,
    paddingBottom: 20,
  },
  categories: {
    flexDirection: "row",
    gap: 8,
  },
});
