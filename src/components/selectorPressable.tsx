import { Pressable, StyleSheet, Text } from "react-native";

interface selectorProps {
  name: string;
  isSelected: boolean;
  callBack?: () => void;
}

export default function SelectorPressable({
  name,
  callBack,
  isSelected,
}: selectorProps) {
  const styles = StyleSheet.create({
    button: {
      backgroundColor: isSelected ? "#3fbb36" : "#c2c2c2",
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

  return (
    <Pressable
      style={styles.button}
      onPress={() => (callBack ? callBack() : null)}
    >
      <Text style={styles.text}>{name}</Text>
    </Pressable>
  );
}
