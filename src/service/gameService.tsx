import { PlantArticleType } from "@/interface/plantArticleType";
import { normalizeWord } from "@/utils/normalize";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveRecords = async (finalTries: number, finalSeconds: number, plant: string) => {
  const savedMinTry = await AsyncStorage.getItem("minTry");
  const savedMinTime = await AsyncStorage.getItem("minTime");
  const plants = await AsyncStorage.getItem("listPlants");

  if (savedMinTime === null || finalSeconds < Number(savedMinTime)) {
    await AsyncStorage.setItem("minTime", finalSeconds.toString());
  }

  if (savedMinTry === null || finalTries < Number(savedMinTry)) {
    await AsyncStorage.setItem("minTry", finalTries.toString());
  }

  if (plants === null) {
    await AsyncStorage.setItem("listPlants", JSON.stringify([plant]));
  }
  else if (!plants.includes(plant)) {
    const updatedPlants = [...JSON.parse(plants), plant];
    await AsyncStorage.setItem("listPlants", JSON.stringify(updatedPlants));
  }

};

export const createWordObject = (word: string, index: number) => ({
  id: index,
  word: normalizeWord(word),
  rawWord: word,
  isFound: false,
});

export const filterPlantArticles = (
  articles: PlantArticleType[],
  difficulty: string,
  categories: string[],
) => {
  const articlesByDifficulty =
    difficulty && difficulty !== "Toute difficulté"
      ? articles.filter((article) => article.difficulty === difficulty)
      : articles;

  return categories.length === 0
    ? articlesByDifficulty
    : articlesByDifficulty.filter((article) =>
        categories.includes(article.category),
      );
};
