// 1. external packages
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
// 2. components, hooks
import AppButton from "../component/AppButton";
import ErrorMessage from "../component/ErrorMessage";
import Field from "../component/Field";
import GroupIconTile from "../component/GroupIconTile";
import InputFields from "../component/InputFields";
import MemberPicker from "../component/MemberPicker";
import Screen from "../component/Screen";
import { useFormError } from "../hooks/useFormError";
// 3. data, types, styles, texts
import { users } from "../data/auth";
import { createGroup } from "../data/groups";
import { GROUP_ICONS, type Group, type GroupIcon, type User } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "./strings";

type Props = {
  user: User; // the creator, becomes the group's admin
  onCreated: (group: Group) => void;
  onClose: () => void;
};

// Pop-up form: name the group, pick a picture, tick who should be in it.
const CreateGroup = ({ user, onCreated, onClose }: Props) => {
  const { error, setError, clearOnChange } = useFormError();
  const [name, setName] = useState("");
  const [icon, setIcon] = useState<GroupIcon>("home");
  const [memberIds, setMemberIds] = useState<string[]>([]);

  // Everyone except yourself (you're always in the groups you create)
  const others = users.filter((u) => u.id !== user.id).sort((a, b) => a.name.localeCompare(b.name));

  const handleCreate = () => {
    if (!name.trim()) {
      setError(strings.groups.nameRequired);
      return;
    }
    onCreated(createGroup(name, icon, user.id, memberIds));
  };

  return (
    <Screen text={strings.groups.newGroup} subtitle={strings.groups.newGroupSubtitle} onClose={onClose}>
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
      >
        <Field label={strings.groups.name}>
          <InputFields value={name} onChangeText={clearOnChange(setName)} placeholder={strings.groups.namePlaceholder} />
        </Field>

        <Field label={strings.groups.picture}>
          <View style={styles.icons}>
            {GROUP_ICONS.map((option) => (
              <Pressable
                key={option}
                onPress={() => setIcon(option)}
                accessibilityRole="radio"
                accessibilityLabel={option}
                accessibilityState={{ selected: icon === option }}
                // The chosen picture gets a green ring
                style={[styles.iconOption, icon === option && styles.iconSelected]}
              >
                <GroupIconTile icon={option} size={38} />
              </Pressable>
            ))}
          </View>
        </Field>

        <Field label={`${strings.groups.members} · ${strings.groups.chosenCount(memberIds.length)}`}>
          <MemberPicker people={others} selectedIds={memberIds} onChange={setMemberIds} />
        </Field>

        <ErrorMessage message={error} />
      </ScrollView>
      <View style={styles.create}>
        <AppButton title={strings.groups.create} onPress={handleCreate} />
      </View>
    </Screen>
  );
};

export default CreateGroup;

const styles = StyleSheet.create({
  form: {
    gap: 18,
    paddingTop: 24,
    paddingBottom: 12,
  },
  icons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  iconOption: {
    padding: 3,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: "transparent", // same size as the selected ring, so nothing jumps
  },
  iconSelected: {
    borderColor: colors.primary,
  },
  create: {
    paddingTop: 12, // Screen adds the Close button underneath
  },
});
