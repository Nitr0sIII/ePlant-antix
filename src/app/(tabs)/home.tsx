import SelectorPressable from "@/components/selectorPressable";
import * as DATA from "@/data/data";
import { stylesCss } from "@/styles/styles";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function Home() {
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState<string[]>([]);
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={stylesCss.container}>
      <View style={stylesCss.header}>
        <Text style={stylesCss.title}>ePlant-antix</Text>
        <Text style={stylesCss.subtitle}>Découvrez et devinez les plantes</Text>
      </View>

      <View style={stylesCss.section}>
        <Text style={stylesCss.title}>Niveau de difficulté</Text>
        <View style={stylesCss.row}>
          {DATA.DIFFICULTY_LEVELS.map((level) => (
            <SelectorPressable
              key={level}
              name={level}
              isSelected={difficulty === level}
              callBack={() => setDifficulty(level)}
              activeColor="#f3c719"
              activeBorderColor="#9e880d"
            />
          ))}
        </View>
      </View>

      <Pressable
        style={stylesCss.button}
        onPress={() =>
          router.push({
            pathname: "/wikidetail/[wikiTitle]",
            params: { wikiTitle: "banane" },
          })
        }
      >
        <Text style={stylesCss.text}>YO mec</Text>
      </Pressable>

      <View style={stylesCss.section}>
        <Text style={stylesCss.title}>Catégories de plantes</Text>
        <View style={stylesCss.gridContainer}>
          {DATA.PLANT_CATEGORIES.map((cate) => (
            <SelectorPressable
              key={cate}
              name={cate}
              isSelected={category.includes(cate)}
              activeColor="#49c0f8"
              activeBorderColor="#2b70c9"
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
        style={stylesCss.button}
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
        <Text style={stylesCss.text}>Jouer</Text>
      </Pressable>
    </ScrollView>
  );
}
