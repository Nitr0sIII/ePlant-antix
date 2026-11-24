import BoxWord from "@/components/boxWord";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import getPlantArticle from "../../api/wikipediaApi";

export default function Index() {
  const [request, setRequest] = useState({
    title: "title",
    text: "content",
  });

  useEffect(() => {
    const fetchData = async () => {
      const result = await getPlantArticle("Pissenlit");
      if (result) {
        setRequest(result);
      }
    };
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        {request.text.split(" ").map((word, index) => (
          <BoxWord key={index} word={word} />
        ))}
      </View>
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
