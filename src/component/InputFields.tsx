import { useState } from "react";
import { StyleSheet, View, TextInput, TextInputProps } from "react-native";
import { colors } from "../theme/colors";

type InputType = "text" | "email" | "name" | "address" | "phone";

const INPUT_SETTINGS: Record<InputType, Partial<TextInputProps>> = {
  text: {},
  email: {
    keyboardType: "email-address",
    autoCapitalize: "none",
    autoComplete: "email",
  },
  name: {
    autoCapitalize: "words",
    autoComplete: "name",
  },
  address: {
    autoCapitalize: "words",
    autoComplete: "street-address",
  },
  phone: {
    keyboardType: "phone-pad",
    autoComplete: "tel",
  },
};

type Props = Pick<TextInputProps, "placeholder" | "value" | "onChangeText"> & {
  type?: InputType;
  multiline?: boolean; // a taller box for a few lines of text, e.g. a message
};

const InputFields = ({ placeholder, value, onChangeText, type = "text", multiline = false }: Props) => {
  const [focused, setFocused] = useState(false); // green border while typing in this field

  return (
    <View style={[styles.container, multiline && styles.multiline, focused && styles.focused]}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholderText}
        selectionColor={colors.primary}
        keyboardAppearance="dark"
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCorrect={multiline} // spell-check helps in messages, but not in e-mails or names
        multiline={multiline}
        textAlignVertical="top" // Android: start typing at the top of a tall box
        {...INPUT_SETTINGS[type]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 52,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBackground,
    justifyContent: "center",
  },
  multiline: {
    height: 110,
    paddingVertical: 12,
  },
  focused: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
});

export default InputFields;
