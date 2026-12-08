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

  useFocusEffect(useCallback(() => {
    loadPlantsFromStorage();
  }, []));

  return (
    <View>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bienvenue sur ePlant-antix</Text>
      </View>

      {/* Cards Section */}
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Mes Plantes</Text>
          <Text style={styles.description}>
            Découvrez vos plantes et leurs besoins spécifiques pour les garder
            en bonne santé.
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
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: palette.background,
    padding: 14,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: palette.textDark,
    textAlign: "center",
  },
  container: {
    backgroundColor: palette.background,
    padding: 10,
    justifyContent: "center",
  },
  card: {
    alignItems: "center",
    backgroundColor: palette.primary,
    padding: 10,
    margin: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.border,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: palette.textLight,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: palette.textLight,
    textAlign: "center",
  },
  containerData: {
    backgroundColor: palette.card,
    padding: 20,
  },
  smallCard: {
    width: 140,
    height: 120,
    alignItems: "center",
    backgroundColor: palette.primary,
    padding: 10,
    margin: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.border,
    marginBottom: 20,
  },
  smallTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: palette.textLight,
    textAlign: "center",
  },
  categoryTag: {
    fontSize: 12,
    fontWeight: "600",
    color: palette.textDark,
    backgroundColor: palette.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginTop: 8,
  },
});
