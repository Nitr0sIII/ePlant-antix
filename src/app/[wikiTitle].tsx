import getPlantArticle from "@/api/wikipediaApi";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function DetailsWikiCard() {
  const { wikiTitle } = useLocalSearchParams<{ wikiTitle: string }>();
  const [article, setArticle] = useState({
    title: "",
    text: "",
    image: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const result = await getPlantArticle(wikiTitle);
      if (result) {
        setArticle(result);
      }
    };

    fetchData();
  }, [wikiTitle]);

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.pokemonCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.title} numberOfLines={1}>
            {article.title || "aezeaeaez"}
          </Text>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>PLANTE</Text>
          </View>
        </View>

        <View style={styles.imageContainer}>
          {article.image ? (
            <Image style={styles.image} source={{ uri: article.image }} />
          ) : (
            <View style={styles.imagePlaceholder} />
          )}
        </View>

        <View style={styles.dexBox}>
          <View style={styles.dexHeader}>
            <Text style={styles.dexLabel}>Description Botanique</Text>
          </View>
          <Text style={styles.text}>{article.text}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#162217",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  pokemonCard: {
    width: "100%",
    maxWidth: 350,
    backgroundColor: "#d4af37",
    borderRadius: 20,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
    borderWidth: 3,
    borderColor: "#f4e085",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "900",
    color: "#1c3819",
    flex: 1,
    marginRight: 8,
  },
  typeBadge: {
    backgroundColor: "#4c9a2a",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#285417",
  },
  typeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  imageContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 4,
    borderColor: "#8b5a2b",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    height: 250,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imagePlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#e0dcd0",
  },
  dexBox: {
    backgroundColor: "#fcf8ee",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: "#c2b280",
  },
  dexHeader: {
    borderBottomWidth: 1,
    borderBottomColor: "#e6dec5",
    paddingBottom: 4,
    marginBottom: 6,
  },
  dexLabel: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#665a3d",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  text: {
    fontSize: 13,
    color: "#333",
    lineHeight: 18,
  },
});
