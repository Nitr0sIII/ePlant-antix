import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface wordType {
  id: number;
  word: string;
  isFound: boolean;
}

const spaceUnit = 10;

export default function BoxWord({ id, word, isFound }: wordType) {
  const [pressState, setPressState] = useState(false);
  const spaceChaine = spaceUnit * word.length;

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
    text: {
      color: isFound ? "black" : "white",
      fontWeight: "bold",
    },
    pressable: {
      minWidth: spaceChaine,
      minHeight: 24,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  });

  return (
    <View style={isFound ? styles.foundBox : styles.notFoundBbox}>
      <Pressable style={styles.pressable} onPress={() => setPressState(true)}>
        <Text style={styles.text}>
          {isFound ? word : ""}
          {pressState ? (isFound ? "" : word.length) : ""}
        </Text>
      </Pressable>
    </View>
  );
}
