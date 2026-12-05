import SelectorPressable from "@/components/selectorPressable";
import * as DATA from "@/data/data";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState<string[]>([]);
  const router = useRouter();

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
              isSelected={difficulty === level}
            />
          ))}
        </View>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.push(`/../${"banane"}`)}
      >
        <Text style={styles.text}>YO mec</Text>
      </Pressable>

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

      <Pressable
        style={styles.button}
        onPress={() => {
          router.push({
            pathname: "../game",
            params: {
              difficulty,
              category: category,
            },
          });
        }}
      >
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
