import { PlantArticleType } from "@/interface/plantArticleType";
import { normalizeWord } from "@/utils/normalize";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveRecords = async (finalTries: number, finalSeconds: number) => {
  await AsyncStorage.setItem("minTry", finalTries.toString());
  await AsyncStorage.setItem("minTime", finalSeconds.toString());
};

export const createWordObject = (word: string, index: number) => ({
  id: index,
  word: normalizeWord(word),
  rawWord: word,
  isFound: false,
});

export const filterPlantArticle =
  (difficulty: string, category: string[]) => (article: PlantArticleType) => {
    const matchesDifficulty = !difficulty || article.difficulty === difficulty;
    const matchesCategory =
      category.length === 0 || category.includes(article.category);

    return matchesDifficulty && matchesCategory;
  };
