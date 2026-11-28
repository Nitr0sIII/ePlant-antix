import { StyleSheet, Text, View } from "react-native";

interface wordType {
  id: number;
  word: string;
  isFound: boolean;
}
export default function BoxWord({ id, word, isFound }: wordType) {
  const spaceChaine = "   ".repeat(word.length);

  const styles = StyleSheet.create({
    notFoundBbox: {
      backgroundColor: "black",
      margin: 3,
      borderRadius: 5,
    },
    foundBox: {
      borderColor: "black",
      margin: 3,
      borderRadius: 5,
    },
  });

  return (
    <View style={isFound ? styles.foundBox : styles.notFoundBbox}>
      <Text>{isFound ? word : spaceChaine}</Text>
    </View>
  );
}
