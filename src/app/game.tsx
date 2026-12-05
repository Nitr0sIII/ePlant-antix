import getPlantArticle from "@/api/wikipediaApi";
import BoxWord from "@/components/boxWord";
import * as DATA from "@/data/data";
import { PlantArticleType } from "@/interface/plantArticleType";
import { WordType } from "@/interface/wordType";
import * as HG_Service from "@/service/gameService";
import { normalizeWord } from "@/utils/normalize";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    difficulty?: string;
    category?: string;
  }>();

  const difficulty = params.difficulty ?? "";
  const category: string[] = params.category ? [params.category] : [];

  const [selectedArticle, setSelectedArticle] =
    useState<PlantArticleType | null>(null);
  const [titleWord, setTitleWord] = useState<WordType[]>([]);
  const [contentWord, setContentWord] = useState<WordType[]>([]);
  const [inputText, setInputText] = useState("");
  const [totalTry, setTotalTry] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isWin, setIsWin] = useState(false);

  const handleSubmit = () => {
    if (isWin) return;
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
        prevContent.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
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

  // Timer
  useEffect(() => {
    if (isWin) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isWin]);

  // Init game
  useEffect(() => {
    const fetchData = async () => {
      let filteredArticles = DATA.PLANT_ARTICLES.filter(
        HG_Service.filterPlantArticle(difficulty, category),
      );

      if (filteredArticles.length === 0) {
        filteredArticles = DATA.PLANT_ARTICLES;
      }

      const randomArticle =
        filteredArticles[Math.floor(Math.random() * filteredArticles.length)];

      setSelectedArticle(randomArticle);

      const result = await getPlantArticle(randomArticle.wikiTitle);

      if (result) {
        const title = result.title.split(" ").map(HG_Service.createWordObject);
        const content = result.text.split(" ").map(HG_Service.createWordObject);

        setTitleWord(title);
        setContentWord(content);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={styles.gameContainer}>
      <View style={styles.headerGame}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        <View style={styles.gameInfoContainer}>
          <Text style={styles.headerTitle}>
            {selectedArticle ? selectedArticle.category : "azeazeaez"}
          </Text>
          <Text style={styles.headerSubtitle}>
            {selectedArticle
              ? `Difficulté : ${selectedArticle.difficulty}`
              : ""}
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.statText}>Essais : {totalTry}</Text>
          <Text style={styles.statText}>Temps : {seconds}s</Text>
        </View>
      </View>

      {isWin && (
        <View style={styles.winBanner}>
          <Text style={styles.winTitle}>Gange</Text>
          <Text style={styles.winSubtitle}>
            Trouve en {totalTry} essais et {seconds} secondes
          </Text>
          <Pressable style={styles.replayButton} onPress={() => router.back()}>
            <Text style={styles.replayButtonText}>Retour au menu</Text>
          </Pressable>
        </View>
      )}

      <ScrollView style={styles.mainContent}>
        <View style={styles.titleCard}>
          <Text style={styles.sectionLabel}>TITRE DE L'ARTICLE</Text>
          <View style={styles.wordsWrapper}>
            {titleWord.map((w) => (
              <BoxWord key={w.id} id={w.id} word={w.word} isFound={w.isFound} />
            ))}
          </View>
        </View>

        <View style={styles.contentSection}>
          <Text style={styles.sectionLabel}>DESCRIPTION</Text>
          <View style={styles.wordsWrapper}>
            {contentWord.map((w) => (
              <BoxWord key={w.id} id={w.id} word={w.word} isFound={w.isFound} />
            ))}
          </View>
        </View>
      </ScrollView>

      {!isWin && (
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
      )}
    </View>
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
  winBanner: {
    backgroundColor: "#d4af37",
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#b8972d",
  },
  winTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#1c3819",
    marginBottom: 4,
  },
  winSubtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1c3819",
    marginBottom: 10,
  },
  replayButton: {
    backgroundColor: "#162217",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  replayButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 13,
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
