import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import getPlantArticle from "../api/wikipediaApi";

export default function Index() {
  const [request, setRequest] = useState({
    title: "title",
    text: "content",
  });

  useEffect(() => {
    const fetchData = async () => {
      const result = await getPlantArticle("Pissenlit");
      setRequest(result);
    };
    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text>{request.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
