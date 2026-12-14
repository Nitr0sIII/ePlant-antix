import getPlantArticle from "@/api/wikipediaApi";
import CardCollection from "@/components/cardCollection";
import { CardCollectionType } from "@/interface/cardCollectionType";
import { useState, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { palette } from "../../styles/palette";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function index() {
  const [articleFromPlants, setArticleFromPlants] = useState<
    CardCollectionType[]
  >([]);

  async function loadPlantsFromStorage() {
    const listPlants = await AsyncStorage.getItem("listPlants");
    const plants: string[] = listPlants ? JSON.parse(listPlants) : [];

    const articles = await Promise.all(
      plants.map(async (plant) => {
        const article = await getPlantArticle(plant);
        return {
          title: article?.title,
          content: article?.text,
          image: article?.image,
        };
      }),
    );
    setArticleFromPlants(articles);
  }

  useFocusEffect(
    useCallback(() => {
      loadPlantsFromStorage();
    }, []),
  );

  const totalPlants = articleFromPlants.length;

  return (
    <View>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pokeplantix</Text>
        <View style={styles.gameHeaderInfo}>
          <Text style={styles.number}>{totalPlants}</Text>
          <Text style={styles.label}>Découvertes</Text>
        </View>
      </View>

      {/* Cards Section */}
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.headerTitle}>Collection personnelle</Text>
          <Text style={styles.title}>Mes Plantes</Text>
          <Text style={styles.description}>
            Retrouvez ici toutes les espèces observées lors de vos explorations.
            Chaque fiche rassemble ses informations clés et son visuel pour
            enrichir votre carnet.
          </Text>
        </View>
      </View>

      <View style={styles.containerData}>
        <FlatList
          data={articleFromPlants}
          keyExtractor={(item, index) => `${item.title}-${index}`}
          numColumns={2}
          renderItem={({ item }) => (
            <CardCollection
              title={item.title}
              content={`${item.content}`}
              image={`${item.image}`}
            />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: palette.background,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: palette.textDark,
    letterSpacing: -0.4,
    textAlign: "left",
  },
  gameHeaderInfo: {
    flexDirection: "row",
    alignItems: "baseline",
    backgroundColor: palette.card,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: palette.border,
  },
  number: {
    fontSize: 16,
    fontWeight: "800",
    color: palette.primary,
    marginRight: 5,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: palette.textDark,
    opacity: 0.75,
  },
  container: {
    backgroundColor: palette.background,
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: "center",
  },
  card: {
    backgroundColor: palette.primary,
    padding: 20,
    margin: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: palette.textLight,
    letterSpacing: -0.3,
    textAlign: "left",
    marginTop: 4,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: palette.textLight,
    opacity: 0.9,
    textAlign: "left",
  },
  containerData: {
    backgroundColor: palette.background,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: palette.border,
  },
  smallCard: {
    width: 140,
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.primary,
    padding: 10,
    margin: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  smallTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: palette.textLight,
    letterSpacing: -0.2,
    textAlign: "center",
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: "700",
    color: palette.textDark,
    backgroundColor: palette.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginTop: 8,
    letterSpacing: 0.3,
  },
});