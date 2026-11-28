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
  }, []);

  const checkWord = (wordInput: string) => {
    const normalizedInput = normalizeWord(wordInput);
    if (!normalizedInput) return;

    const isInTitle = titleWord.some((w) => w.word === normalizedInput);
    const isInContent = contentWord.some((w) => w.word === normalizedInput);

    if (isInTitle) {
      setTitleWord((prevTitle) =>
        prevTitle.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
      );

      setContentWord((prevContent) =>
        prevContent.map((w) => {
          return { ...w, isFound: true };
        }),
      );
      console.log("Oui le titre");
    } else if (isInContent) {
      setContentWord((prevContent) =>
        prevContent.map((w) =>
          w.word === normalizedInput ? { ...w, isFound: true } : w,
        ),
      );
      console.log("Ouii un mot");
    } else {
      console.log("nope rien toruve");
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
      <View>
        <Text>Trouve ce mot !</Text>
      </View>
      <View style={styles.titleContainer}>
        {titleWord.map((w) => (
          <BoxWord key={w.id} id={w.id} word={w.word} isFound={w.isFound} />
        ))}
      </View>
      <View style={styles.titleContainer}>
        {contentWord.map((w) => (
          <BoxWord key={w.id} id={w.id} word={w.word} isFound={w.isFound} />
        ))}
      </View>
      <TextInput
        style={styles.input}
        onChangeText={setInputText}
        placeholder="Entrer un mot"
        value={inputText}
      />
      <Pressable onPress={() => checkWord(inputText)}>
        <Text>Entrer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  titleContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 16,
  },
  input: {
    height: 40,
    margin: 12,
    minWidth: 200,
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },
});
