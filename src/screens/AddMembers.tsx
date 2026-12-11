// 1. external packages
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
// 2. components, hooks
import AppButton from "../component/AppButton";
import ErrorMessage from "../component/ErrorMessage";
import MemberPicker from "../component/MemberPicker";
import Screen from "../component/Screen";
// 3. data, types, styles, texts
import { addMembers, getUsersNotInGroup } from "../data/groups";
import { strings } from "./strings";
import EmptyText from "../component/EmptyText";

type Props = {
  groupId: string;
  onAdded: () => void; // runs after people were added, so the group page can refresh
  onClose: () => void;
};

// Pop-up: tick people who aren't in the group yet, then Add.
const AddMembers = ({ groupId, onAdded, onClose }: Props) => {
  const [people] = useState(() => getUsersNotInGroup(groupId)); // read once when the pop-up opens
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAdd = () => {
    if (selectedIds.length === 0) {
      setError(strings.groups.pickSomeone);
      return;
    }
    addMembers(groupId, selectedIds);
    onAdded();
  };

  return (
    <Screen text={strings.groups.addMembersTitle} onClose={onClose}>
      {people.length === 0 ? (
        <EmptyText>{strings.groups.nobodyToAdd}</EmptyText>
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
            <MemberPicker
              people={people}
              selectedIds={selectedIds}
              onChange={(ids) => {
                setSelectedIds(ids);
                setError(null);
              }}
            />
            <ErrorMessage message={error} />
          </ScrollView>
          <View style={styles.add}>
            <AppButton title={strings.groups.addButton} onPress={handleAdd} />
          </View>
        </>
      )}
    </Screen>
  );
};

export default AddMembers;

const styles = StyleSheet.create({
  list: {
    gap: 12,
    paddingTop: 24,
  },
  add: {
    paddingTop: 12,
  },
});
