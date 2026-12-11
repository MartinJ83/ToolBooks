// 1. external packages
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
// 2. components
import AppModal from "../component/AppModal";
import Chip from "../component/Chip";
import EmptyText from "../component/EmptyText";
import GroupItemRow from "../component/GroupItemRow";
import Screen from "../component/Screen";
import Loading from "../component/Loading";
import { useFocusData } from "../hooks/useFocusData";
// 3. data, types, styles, texts
import { getGroupsForUser, getItemsInMyGroups, type GroupItemEntry } from "../data/groups";
import { hasPendingRequest } from "../data/loanRequests";
import { CATEGORIES, type Category, type User } from "../types/user";
import { strings } from "./strings";
// 4. screens
import AskToBorrow from "./AskToBorrow";

type Props = { user: User };

// Everything people in your groups own: what you could borrow.
const GroupItemsList = ({ user }: Props) => {
  const [categories, setCategories] = useState<Category[]>(CATEGORIES.map((c) => c.value));
  const [availableOnly, setAvailableOnly] = useState(false);
  const [asking, setAsking] = useState<GroupItemEntry | null>(null); // the item in the Ask to borrow pop-up

  // Read every time the page is shown, e.g. after joining a group or a loan changed
  const { data, error, reload } = useFocusData(
    useCallback(
      () => ({ items: getItemsInMyGroups(user.id), hasGroups: getGroupsForUser(user.id).length > 0 }),
      [user.id]
    )
  );

  const toggleCategory = (c: Category) =>
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  // Empty until the first load is done (the spinner shows meanwhile)
  const items = data?.items ?? [];
  const hasGroups = data?.hasGroups ?? false;

  const shown = items.filter(
    (entry) => categories.includes(entry.item.category) && (!availableOnly || entry.status === "available")
  );

  // Close the pop-up and re-read, so the item shows "Requested"
  const handleSent = () => {
    setAsking(null);
    reload();
  };

  const emptyText = !hasGroups
    ? strings.groupItems.noGroups
    : items.length === 0
      ? strings.groupItems.noItems
      : strings.groupItems.noMatch;

  return (
    <Screen text={strings.groupItems.title} subtitle={data ? strings.groupItems.subtitle(items.length) : undefined}>
      {!data && <Loading error={error} onRetry={reload} />}

      {/* Filters: categories, plus "Available only" to see what you can borrow right now */}
      {items.length > 0 && (
        <View style={styles.filters}>
          {CATEGORIES.map((c) => (
            <Chip
              key={c.value}
              label={c.label}
              selected={categories.includes(c.value)}
              onPress={() => toggleCategory(c.value)}
            />
          ))}
          <Chip
            label={strings.groupItems.availableOnly}
            selected={availableOnly}
            onPress={() => setAvailableOnly((on) => !on)}
          />
        </View>
      )}

      {data && (
        <FlatList
          data={shown}
          keyExtractor={(entry) => entry.item.id}
          renderItem={({ item: entry }) => (
            <GroupItemRow
              entry={entry}
              meId={user.id}
              groupNames={entry.groups.map((g) => g.name).join(" · ")} // which groups you share with the owner
              requested={hasPendingRequest(entry.item.id, user.id)}
              onPress={() => setAsking(entry)}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.gap} />}
          ListEmptyComponent={<EmptyText>{emptyText}</EmptyText>}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
        />
      )}

      <AppModal visible={!!asking} onClose={() => setAsking(null)}>
        {asking && <AskToBorrow entry={asking} me={user} onSent={handleSent} onClose={() => setAsking(null)} />}
      </AppModal>
    </Screen>
  );
};

export default GroupItemsList;

const styles = StyleSheet.create({
  filters: {
    flexDirection: "row",
    flexWrap: "wrap", // "Available only" moves to a new line on narrow phones
    gap: 8,
    marginTop: 16,
  },
  list: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  gap: {
    height: 8,
  },
});
