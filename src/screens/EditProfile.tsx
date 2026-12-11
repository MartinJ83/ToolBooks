// 1. external packages
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
// 2. components, hooks
import AppButton from "../component/AppButton";
import ErrorMessage from "../component/ErrorMessage";
import Field from "../component/Field";
import InputFields from "../component/InputFields";
import Screen from "../component/Screen";
import { useFormError } from "../hooks/useFormError";
// 3. data, types, styles, texts
import { validateProfile } from "../data/auth";
import type { User } from "../types/user";
import { strings } from "./strings";

type Props = {
  user: User; // the current details, used as start values
  onSave: (user: User) => void; // runs with the checked, cleaned-up details
  onClose: () => void; // Close button: nothing is changed
};

// Pop-up form for changing your own name, phone, email and address.
const EditProfile = ({ user, onSave, onClose }: Props) => {
  const { error, setError, clearOnChange } = useFormError();
  const [name, setName] = useState(user.name);
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);
  const [email, setEmail] = useState(user.email);
  const [address, setAddress] = useState(user.address);

  const handleSave = () => {
    // ...user keeps the fields the form doesn't show, like id and avatarUri
    const result = validateProfile({ ...user, name, phoneNumber, email, address });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onSave(result.user);
  };

  return (
    <Screen text={strings.profile.editButton} subtitle={strings.profile.editSubtitle} onClose={onClose}>
      {/* Scrolls if the keyboard or a small phone leaves too little room */}
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
      >
        <Field label={strings.profile.name}>
          <InputFields type="name" value={name} onChangeText={clearOnChange(setName)} />
        </Field>
        <Field label={strings.profile.phone}>
          <InputFields type="phone" value={phoneNumber} onChangeText={clearOnChange(setPhoneNumber)} />
        </Field>
        <Field label={strings.profile.email}>
          <InputFields type="email" value={email} onChangeText={clearOnChange(setEmail)} />
        </Field>
        <Field label={strings.profile.address}>
          <InputFields type="address" value={address} onChangeText={clearOnChange(setAddress)} />
        </Field>
        <ErrorMessage message={error} />
      </ScrollView>
      <View style={styles.save}>
        <AppButton title={strings.profile.save} onPress={handleSave} />
      </View>
    </Screen>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  form: {
    gap: 16,
    paddingTop: 24,
    paddingBottom: 12,
  },
  save: {
    paddingTop: 12, // Screen adds the Close button underneath
  },
});
