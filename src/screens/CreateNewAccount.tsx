// 1. external packages
import { useState } from "react";
import { View } from "react-native";
// 2. components, hooks
import AppButton from "../component/AppButton";
import ErrorMessage from "../component/ErrorMessage";
import InputFields from "../component/InputFields";
import Screen from "../component/Screen";
import { useFormError } from "../hooks/useFormError";
// 3. data, types, styles, texts
import { registerUser } from "../data/auth";
import type { User } from "../types/user";
import { commonStyles } from "../theme/commonStyles";
import { strings } from "./strings";

type Props = {
  onCreated: (user: User) => void;
  onClose: () => void;
};

const CreateNewAccount = ({ onCreated, onClose }: Props) => {
  const { error, setError, clearOnChange } = useFormError();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleCreate = () => {
    const result = registerUser({ email, name, address, phoneNumber });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onCreated(result.user);
  };

  return (
    <Screen text={strings.createAccount.title} onClose={onClose} brand>
      <View style={commonStyles.form}>
        <InputFields
          type="email"
          placeholder={strings.common.emailPlaceholder}
          value={email}
          onChangeText={clearOnChange(setEmail)}
        />
        <InputFields
          type="name"
          placeholder={strings.createAccount.namePlaceholder}
          value={name}
          onChangeText={clearOnChange(setName)}
        />
        <InputFields
          type="address"
          placeholder={strings.createAccount.addressPlaceholder}
          value={address}
          onChangeText={clearOnChange(setAddress)}
        />
        <InputFields
          type="phone"
          placeholder={strings.createAccount.phonePlaceholder}
          value={phoneNumber}
          onChangeText={clearOnChange(setPhoneNumber)}
        />
        <ErrorMessage message={error} />
      </View>
      <AppButton
        onPress={handleCreate}
        title={strings.createAccount.createButton}
      />
    </Screen>
  );
};

export default CreateNewAccount;
