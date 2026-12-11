// 1. external packages
import { ScrollView, StyleSheet } from "react-native";
// 2. components, hooks
import ItemForm from "../component/ItemForm";
import Screen from "../component/Screen";
// 3. data, types, styles, texts
import type { Item } from "../types/user";
import { strings } from "./strings";

type Props = {
  item: Item;
  onSave: (item: Item) => void;
  onClose: () => void;
};

const EditItem = ({ item, onSave, onClose }: Props) => (
  <Screen text={strings.editItem.title} onClose={onClose}>
    <ScrollView
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
    >
      <ItemForm item={item} submitLabel={strings.editItem.saveButton} onSubmit={onSave} />
    </ScrollView>
  </Screen>
);

export default EditItem;

const styles = StyleSheet.create({
  content: {
    marginTop: 24,
    paddingBottom: 20,
  },
});
