import { Pressable, StyleSheet, Text } from "react-native";

interface selectorProps {
  name: string;
  callBack: () => void;
}

export default function SelectorPressable({ name, callBack }: selectorProps) {
  return (
    <Pressable style={styles.button} onPress={() => callBack()}>
      <Text style={styles.text}>{name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#3fbb36",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});
