import BoxWord from "@/components/boxWord";
import SelectorPressable from "@/components/selectorPressable";
import * as DATA from "@/data/data";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import getPlantArticle from "../../api/wikipediaApi";

interface WordType {
  id: number;
  word: string;
  isFound: boolean;
}

interface PlantArticleType {
  wikiTitle: string;
  difficulty: string;
  category: string;
}

export default function Game() {
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState<String[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const [selectedArticle, setSelectedArticle] = useState<PlantArticleType | null>(null);

  const [titleWord, setTitleWord] = useState<WordType[]>([]);
  const [contentWord, setContentWord] = useState<WordType[]>([]);
  const [inputText, setInputText] = useState("");
  const [totalTry, setTotalTry] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    setTotalTry(0);
    setSeconds(0);
    setTitleWord([]);
    setContentWord([]);
    setSelectedArticle(null);

    const fetchData = async () => {
      try {
        let filteredArticles = DATA.PLANT_ARTICLES.filter((article) => {
          const matchesDifficulty = difficulty
            ? article.difficulty === difficulty
            : true;

          const matchesCategory =
            category.length > 0 ? category.includes(article.category) : true;

          return matchesDifficulty ? matchesCategory : null;
        });

        if (filteredArticles.length === 0) {
          filteredArticles = DATA.PLANT_ARTICLES;
        }

        const randomArticle =
          filteredArticles[Math.floor(Math.random() * filteredArticles.length)];

        setSelectedArticle(randomArticle);

        const result = await getPlantArticle(randomArticle.wikiTitle);
        if (result) {
          const title = result.title.split(" ").map((word, index) => ({
            id: index,
            word: normalizeWord(word),
            isFound: false,
          }));
          const content = result.text.split(" ").map((word, index) => ({
            id: index,
            word: normalizeWord(word),
            isFound: false,
          }));
          setTitleWord(title);
          setContentWord(content);
        }
      } catch (error) {
        console.error("Error", error);
      }
    };

    fetchData();

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleSubmit = () => {
    const normalizedInput = normalizeWord(inputText);
    if (!normalizedInput) return;

    setTotalTry((prev) => prev + 1);

    const isInTitle = titleWord.some((w) => w.word === normalizedInput);
    const isInContent = contentWord.some((w) => w.word === normalizedInput);

    if (isInTitle) {
      setTitleWord((prevTitle) =>
        prevTitle.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
      );
      setContentWord((prevContent) =>
        prevContent.map((w) => ({ ...w, isFound: true })),
      );
    } else if (isInContent) {
      setContentWord((prevContent) =>
        prevContent.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
      );
    }

    setInputText("");
  };

  const normalizeWord = (word: string) =>
    word
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,!?;:()]/g, "")
      .trim();

  if (isPlaying) {
    return (
      <View style={styles.gameContainer}>
        <View style={styles.headerGame}>
          <Pressable
            style={styles.backButton}
            onPress={() => setIsPlaying(false)}
          >
            <Text style={styles.backButtonText}>Retour</Text>
          </Pressable>
          
          <View style={styles.gameInfoContainer}>
            <Text style={styles.headerTitle}>
              {selectedArticle ? selectedArticle.category : "Chargement..."}
            </Text>
            <Text style={styles.headerSubtitle}>
              {selectedArticle ? `Difficulté : ${selectedArticle.difficulty}` : ""}
            </Text>
          </View>

          <View style={styles.statsContainer}>
            <Text style={styles.statText}>Essais : {totalTry}</Text>
            <Text style={styles.statText}>Temps : {seconds}s</Text>
          </View>
        </View>

        <ScrollView style={styles.mainContent}>
          <View style={styles.titleCard}>
            <Text style={styles.sectionLabel}>TITRE DE L'ARTICLE</Text>
            <View style={styles.wordsWrapper}>
              {titleWord.map((w) => (
                <BoxWord
                  key={w.id}
                  id={w.id}
                  word={w.word}
                  isFound={w.isFound}
                />
              ))}
            </View>
          </View>

          <View style={styles.contentSection}>
            <Text style={styles.sectionLabel}>DESCRIPTION</Text>
            <View style={styles.wordsWrapper}>
              {contentWord.map((w) => (
                <BoxWord
                  key={w.id}
                  id={w.id}
                  word={w.word}
                  isFound={w.isFound}
                />
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            onChangeText={setInputText}
            placeholder="Proposer un mot..."
            value={inputText}
            onSubmitEditing={handleSubmit}
            submitBehavior="submit"
            returnKeyType="send"
            autoFocus={true}
          />
          <Pressable style={styles.buttonGame} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Valider</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.mainTitle}>ePlant-antix</Text>
        <Text style={styles.subtitle}>Découvrez et devinez les plantes</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Niveau de difficulté</Text>
        <View style={styles.row}>
          {DATA.DIFFICULTY_LEVELS.map((level) => (
            <SelectorPressable
              key={level}
              name={level}
              callBack={() => setDifficulty(level)}
              isSelected={difficulty.includes(level) ? true : false}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Catégories de plantes</Text>
        <View style={styles.gridContainer}>
          {DATA.PLANT_CATEGORIES.map((cate) => (
            <SelectorPressable
              key={cate}
              name={cate}
              isSelected={category.includes(cate)}
              callBack={() => {
                setCategory((prev) =>
                  prev.includes(cate)
                    ? prev.filter((item) => item !== cate)
                    : [...prev, cate],
                );
              }}
            />
          ))}
        </View>
      </View>

      <Pressable style={styles.button} onPress={() => setIsPlaying(true)}>
        <Text style={styles.text}>Jouer</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B5563",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  button: {
    backgroundColor: "#3fbb36",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
  gameContainer: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: 40,
  },
  headerGame: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  gameInfoContainer: {
    alignItems: "center",
    flex: 1,
    paddingHorizontal: 10,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#4B5563",
    marginTop: 2,
    textAlign: "center",
  },
  backButton: {
    paddingVertical: 4,
    paddingRight: 8,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3fbb36",
  },
  statsContainer: {
    alignItems: "flex-end",
  },
  statText: {
    fontSize: 12,
    color: "#4B5563",
  },
  mainContent: {
    flex: 1,
    padding: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "#6B7280",
    marginBottom: 10,
  },
  titleCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 24,
  },
  contentSection: {
    paddingHorizontal: 4,
    paddingBottom: 20,
  },
  wordsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    gap: 10,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#111827",
  },
  buttonGame: {
    height: 44,
    paddingHorizontal: 20,
    backgroundColor: "#111827",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});