import SelectorPressable from "@/components/selectorPressable";
import { LEVEL_CATE } from "@/data/levelCategory";
import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text>Homee</Text>

      {LEVEL_CATE.map((key, index) => (
        <SelectorPressable
          key={key}
          name={key}
          callBack={() => console.log("press")}
        />
      ))}
    </View>
  );  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  titleContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 16,
  },
});
