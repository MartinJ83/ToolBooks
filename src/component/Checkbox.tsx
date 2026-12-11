import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors } from "../theme/colors";

type Props = { label: string; checked: boolean;  onPress: () => void }

const Checkbox = ({ label,checked, onPress }: Props) => (
  <Pressable style={styles.row} onPress={onPress} hitSlop={8}>
    <View style={[styles.box, checked && styles.boxChecked]}>
      {checked && <Text style={styles.check}>✓</Text>}
     

    </View>
    <Text style={styles.label}>{label}</Text>
  </Pressable>
)

export default Checkbox

const styles = StyleSheet.create({
  row:{ 
    flexDirection: "row",
    alignItems: "center", 
    gap: 8,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.textSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  boxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  check: {
    color: colors.onPrimary,
    fontWeight: "bold",
    fontSize: 14, 
  },
  label: { 
    fontSize: 16,
    color: colors.text,
  },
})
