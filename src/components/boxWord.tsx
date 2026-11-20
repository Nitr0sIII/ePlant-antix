import { StyleSheet, Text, View } from "react-native";

type BoxWordProps = {
  word: string;
};

export default function BoxWord({ word }: BoxWordProps) {
  const spaceChaine = "  ".repeat(word.length);

  const styles = StyleSheet.create({
    box: {
      backgroundColor: "black",
      margin: 3,
    },
  });

  return (
    <View style={styles.box}>
      <Text>{spaceChaine}</Text>
    </View>
  );
}
