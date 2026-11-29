import BoxWord from "@/components/boxWord";
import { PLANTS } from "@/data/plantExemple";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import getPlantArticle from "../../api/wikipediaApi";

interface wordType {
  id: number;
  word: string;
  isFound: boolean;
}

export default function Index() {
  const [titleWord, setTitleWord] = useState<wordType[]>([]);
  const [contentWord, setContentWord] = useState<wordType[]>([]);
  const [inputText, setInputText] = useState("");
  const [totalTry, setTotalTry] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const name = PLANTS[Math.floor(Math.random() * PLANTS.length)];
        const result = await getPlantArticle(name);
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
    setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }, []);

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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Devine la plante</Text>
        <View>
          <Text>Essais : {totalTry}</Text>
          <Text>Temps : {seconds}</Text>
        </View>
      </View>

      <View style={styles.mainContent}>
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
      </View>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          onChangeText={setInputText}
          placeholder="Proposer un mot..."
          value={inputText}
        />
        <Pressable style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Valider</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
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
  button: {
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
