// 1. external packages
import { useCallback, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
// 2. components
import AppModal from "../component/AppModal";
import CardsOfItems from "../component/CardsofItems";
import EmptyText from "../component/EmptyText";
import Screen from "../component/Screen";
import Loading from "../component/Loading";
import { useFocusData } from "../hooks/useFocusData";
// 3. data, types, styles, texts
import { getItemsByOwner, updateItem } from "../data/items";
import type { Item, User } from "../types/user";
import { strings } from "./strings";
// 4. screens
import EditItem from "./EditItem";

type Props = { user: User };

// The "Edit item" menu page: your items; tap one to change it in a pop-up.
const EditItemsList = ({ user }: Props) => {
  const [editing, setEditing] = useState<Item | null>(null); // null = no pop-up open

  // Read every time the page is shown, e.g. after adding an item
  const { data: items, error, reload } = useFocusData(useCallback(() => getItemsByOwner(user.id), [user.id]));

  const handleSave = (updated: Item) => {
    updateItem(updated);
    reload(); // show the new name/photos right away
    setEditing(null);
  };

  // One <Screen>: the title stays put, only the content swaps from spinner to list
  return (
    <Screen text={strings.editItem.title} subtitle={strings.editItem.subtitle}>
      {!items ? (
        <Loading error={error} onRetry={reload} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CardsOfItems item={item} onEdit={() => setEditing(item)} />}
          ListEmptyComponent={<EmptyText>{strings.itemList.noItems}</EmptyText>}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
        />
      )}

      <AppModal visible={editing !== null} onClose={() => setEditing(null)}>
        {editing && <EditItem item={editing} onSave={handleSave} onClose={() => setEditing(null)} />}
      </AppModal>
    </Screen>
  );
};

export default EditItemsList;

const styles = StyleSheet.create({
  list: {
    paddingTop: 16,
    paddingBottom: 24,
  },
});
