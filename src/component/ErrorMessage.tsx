import { StyleSheet, Text } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  message: string | null;
};

const ErrorMessage = ({ message }: Props) => {
  if (!message) return null;
  return <Text style={styles.text}>{message}</Text>;
};

export default ErrorMessage;

const styles = StyleSheet.create({
  text: {
    color: colors.error,
    fontSize: 13,
  },
});