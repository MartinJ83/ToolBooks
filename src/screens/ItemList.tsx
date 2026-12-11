// 1. external packages
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useCallback, useState } from "react";
// 2. component, hooks
import CardsOfItems from "../component/CardsofItems";
import Chip from "../component/Chip";
import Screen from "../component/Screen";
import Loading from "../component/Loading";
import { useFocusData } from "../hooks/useFocusData";
// 3. data. types, styles, texts
import { getItemsByOwner } from "../data/items";
import { CATEGORIES } from "../types/user";
import type { User, Item, Category } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "./strings";
// 4. screens
import ItemDetails from "./ItemDetails";
import AppModal from "../component/AppModal";

type Props = {
  user: User;
  onClose?: () => void; // optional: no Close button when opened from the drawer
};

const ItemList = ({ onClose, user }: Props) => {

const [selected, setSelected] = useState<Category[]>(CATEGORIES.map(c => c.value))
  const [openItem, setOpenItem] = useState<Item | null>(null) // null = no details page open
  const closeItem = () => setOpenItem(null)

  // Read the items every time this page is shown, e.g. after adding one on the Add item page.
  const { data: ownedItems, error, reload } = useFocusData(useCallback(() => getItemsByOwner(user.id), [user.id]))

  const toggleCategory = (category: Category) => {
    setSelected(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)   // checked → uncheck
        : [...prev, category]                // unchecked → check
    

      )

  }

  // Empty until the first load is done (the spinner shows meanwhile)
  const allItems = ownedItems ?? []
  const myItems = allItems.filter(item => selected.includes(item.category))
  const emptyText =
    allItems.length === 0 ? strings.itemList.noItems
    : selected.length === 0 ? strings.itemList.noCategory
    : null;

  return (
    <Screen
      text={strings.itemList.title}
      subtitle={ownedItems ? strings.itemList.count(ownedItems.length) : undefined}
      onClose={onClose}
    >
      {!ownedItems && <Loading error={error} onRetry={reload} />}

      {/* Category filters (new items are added from "Add item" in the menu or on Home) */}
      {allItems.length > 0 && (
        <View style={styles.filters}>
          {CATEGORIES.map(c => (
            <Chip key={c.value} label={c.label}
              selected={selected.includes(c.value)} onPress={() => toggleCategory(c.value)}/>
          ))}
        </View>
      )}
      {ownedItems && (
        <FlatList
          data={myItems}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <CardsOfItems
              item={item}
              onOpen={() => setOpenItem(item)} // editing has its own page: "Edit item" in the menu
            />
          )}
          ListEmptyComponent={emptyText? <Text style={styles.noItemsText}>{emptyText}</Text> : undefined}
        />
      )}
      <AppModal
        visible={openItem !== null}
        onClose={closeItem}
      >
        {openItem && <ItemDetails item={openItem} onClose={closeItem} />}
      </AppModal>
    </Screen>
  )
}

export default ItemList

const styles = StyleSheet.create({
  filters: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
    marginBottom: 12,
  },
  noItemsText: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 40,
  },
})