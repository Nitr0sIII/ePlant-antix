import getPlantArticle from "@/api/wikipediaApi";
import BoxWord from "@/components/boxWord";
import * as DATA from "@/data/data";
import { PlantArticleType } from "@/interface/plantArticleType";
import { WordType } from "@/interface/wordType";
import * as GS from "@/service/gameService";
import { stylesCss } from "@/styles/styles";
import { normalizeWord } from "@/utils/normalize";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    difficulty?: string;
    category?: string | string[];
  }>();

  const difficulty = params.difficulty ?? "";
  const category = Array.isArray(params.category)
    ? params.category
    : params.category
      ? params.category
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
      : [];

  const [selectedArticle, setSelectedArticle] =
    useState<PlantArticleType | null>(null);
  const [titleWord, setTitleWord] = useState<WordType[]>([]);
  const [contentWord, setContentWord] = useState<WordType[]>([]);
  const [inputText, setInputText] = useState("");
  const [enteredWords, setEnteredWords] = useState<string[]>([]);
  const [totalTry, setTotalTry] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isWin, setIsWin] = useState(false);
  const [isWordFound, setIsWordFound] = useState(false);
  const [isWordRepeated, setIsWordRepeated] = useState(false);

  const handleSubmit = async () => {
    if (isWin) return;
    setIsWordFound(false);
    setIsWordRepeated(false);
    const normalizedInput = normalizeWord(inputText);

    setTotalTry((prev) => prev + 1);

    if (normalizedInput && enteredWords.includes(normalizedInput)) {
      setIsWordRepeated(true);
      setInputText("");
      return;
    }

    if (normalizedInput) {
      setEnteredWords((prev) => [...prev, normalizedInput]);
    }

    const isInTitle = titleWord.some((w) => w.word === normalizedInput);
    const isInContent = contentWord.some((w) => w.word === normalizedInput);

    if (isInTitle) {
      const updatedTitle = titleWord.map((w) =>
        w.word === normalizedInput ? { ...w, isFound: true } : w,
      );

      setTitleWord(updatedTitle);
      setContentWord((prevContent) =>
        prevContent.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
      );

      const allTitleWordFound = updatedTitle.every((t) => t.isFound);
      if (allTitleWordFound) {
        await GS.saveRecords(
          totalTry + 1,
          seconds,
          selectedArticle?.wikiTitle || "",
        );
        setContentWord((prevContent) =>
          prevContent.map((w) => ({
            ...w,
            isFound: true,
          })),
        );

        setIsWin(true);
      }
      setIsWordFound(true);
    } else if (isInContent) {
      setContentWord((prevContent) =>
        prevContent.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
      );
      setIsWordFound(true);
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
      const filteredArticles = GS.filterPlantArticles(
        DATA.PLANT_ARTICLES,
        difficulty,
        category,
      );

      const randomArticle =
        filteredArticles[Math.floor(Math.random() * filteredArticles.length)];

      setSelectedArticle(randomArticle);

      const result = await getPlantArticle(randomArticle.wikiTitle);

      if (result) {
        const title = result.title.split(" ").map(GS.createWordObject);
        const content = result.text.split(" ").map(GS.createWordObject);

        setTitleWord(title);
        setContentWord(content);
      }
    };

    fetchData();
  }, []);

  return (
    <KeyboardAvoidingView
      style={stylesCss.keyboardAvoidingContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 90}
      /*En attendant qu'on degage le header de react qui decale le input text et le clavier*/
    >
      <View style={stylesCss.gameSafeContainer}>
        <View style={stylesCss.gameHeader}>
          <Pressable
            style={stylesCss.gameBackButton}
            onPress={() => router.back()}
            //fonctionne pas jsp pourquoi
          >
            <Text style={stylesCss.gameBackButtonText}>Retour</Text>
          </Pressable>

          <View style={stylesCss.gameHeaderInfo}>
            <Text style={stylesCss.gameHeaderTitle}>
              {selectedArticle
                ? selectedArticle.category
                : "Chargement mon gars"}
            </Text>
            <Text style={stylesCss.gameHeaderSubtitle}>
              {selectedArticle
                ? `Difficulté : ${selectedArticle.difficulty}`
                : ""}
            </Text>
          </View>

          <View style={stylesCss.gameHeaderStats}>
            <Text style={stylesCss.gameStatText}>Essais : {totalTry}</Text>
            <Text style={stylesCss.gameStatText}>Temps : {seconds}s</Text>
          </View>
        </View>
        {isWin && (
          <View style={stylesCss.winContainer}>
            <Text style={stylesCss.gameWinTitle}>Gagné !</Text>
            <Text style={stylesCss.gameWinSubtitle}>
              Trouvé en {totalTry} essais et {seconds} secondes
            </Text>
            <Pressable style={stylesCss.button} onPress={() => router.back()}>
              <Text style={stylesCss.text}>Retour au menu</Text>
            </Pressable>
          </View>
        )}
        <ScrollView style={stylesCss.scrollContent}>
          <View style={stylesCss.gameSection}>
            <Text style={stylesCss.gameSectionTitle}>TITRE DE L'ARTICLE</Text>
            <View style={stylesCss.wordGrid}>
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

          <View style={stylesCss.gameSection}>
            <Text style={stylesCss.gameSectionTitle}>DESCRIPTION</Text>
            <View style={stylesCss.wordGrid}>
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
        {!isWin && (
          <View style={stylesCss.inputContainer}>
            <TextInput
              style={stylesCss.textInput}
              onChangeText={setInputText}
              placeholder="Proposer un mot..."
              value={inputText}
              onSubmitEditing={handleSubmit}
              submitBehavior="submit"
              returnKeyType="send"
              autoFocus={true}
            />
            <Pressable
              style={[
                stylesCss.button,
                {
                  backgroundColor: isWordRepeated
                    ? "#F59E0B"
                    : isWordFound
                      ? "#10B981"
                      : "#d10f0f",
                  borderColor: isWordRepeated
                    ? "#D97706"
                    : isWordFound
                      ? "#059669"
                      : "#960505",
                },
              ]}
              onPress={handleSubmit}
            >
              <Text style={stylesCss.text}>Valider</Text>
            </Pressable>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
