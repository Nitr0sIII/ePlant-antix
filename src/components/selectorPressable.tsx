import { stylesCss } from "@/styles/styles";
import { Pressable, StyleProp, Text, ViewStyle } from "react-native";

interface SelectorProps {
  name: string;
  isSelected: boolean;
  callBack?: () => void;
  styles?: StyleProp<ViewStyle>;
  activeColor?: string;
  activeBorderColor?: string;
  inactiveColor?: string;
  inactiveBorderColor?: string;
}

export default function SelectorPressable({
  name,
  callBack,
  isSelected,
  styles,
  activeColor = "#49c0f8",
  activeBorderColor = "#2b70c9",
  inactiveColor = "#e1e6e8",
  inactiveBorderColor = "#cbd5e1",
}: SelectorProps) {
  return (
    <Pressable
      style={[
        stylesCss.button,
        {
          backgroundColor: isSelected ? activeColor : inactiveColor,
          borderColor: isSelected ? activeBorderColor : inactiveBorderColor,
        },
        styles,
      ]}
      onPress={callBack}
    >
      <Text
        style={[stylesCss.text, { color: isSelected ? "#FFFFFF" : "#334155" }]}
      >
        {name}
      </Text>
    </Pressable>
  );
}
