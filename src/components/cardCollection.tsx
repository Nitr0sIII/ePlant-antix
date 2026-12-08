import { CardCollectionType } from "@/interface/cardCollectionType";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

export default function CardCollection({
  title,
  content,
  image,
  category,
}: CardCollectionType) {
  return (
    <Pressable
      onPress={() => router.push(`/wikidetail/${title}`)}
      style={({ pressed }) => [
        styles.cardWrapper,
        pressed && styles.cardPressed,
      ]}
    >
      {/* Bordure jaune extérieure typique Pokémon */}
      <View style={styles.cardOuterBorder}>
        {/* Fond intérieur texturé type carte Plante */}
        <View style={styles.cardInner}>
          {/* En-tête : Nom de la plante + Badge catégorie */}
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
            {category && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{category}</Text>
              </View>
            )}
          </View>

          {/* Cadre de l'illustration avec effet biseauté */}
          <View style={styles.imageFrame}>
            <Image
              style={styles.image}
              source={{ uri: image || "https://placeholder.com" }}
            />
          </View>

          {/* Zone de description / Attaque */}
          <View style={styles.descriptionBox}>
            <Text style={styles.content} numberOfLines={3}>
              {content}
            </Text>
          </View>

          {/* Bas de carte façon rareté */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>● ePlant-antix</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    margin: 6,
    maxWidth: "47%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
  },
  cardOuterBorder: {
    backgroundColor: "#F6D03E",
    borderRadius: 12,
    padding: 6,
    borderWidth: 1,
    borderColor: "#D4AF37",
  },
  cardInner: {
    backgroundColor: "#A8D59D",
    borderRadius: 8,
    padding: 6,
    borderWidth: 1,
    borderColor: "#78A86E",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
    paddingHorizontal: 2,
  },
  title: {
    fontSize: 13,
    fontWeight: "800",
    color: "#1B2E18",
    flex: 1,
    marginRight: 4,
  },
  badge: {
    backgroundColor: "#3D8B37",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFF",
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#FFFFFF",
    textTransform: "uppercase",
  },
  imageFrame: {
    width: "100%",
    height: 110,
    backgroundColor: "#FFFFFF",
    borderWidth: 3,
    borderColor: "#E2C044",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 6,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  descriptionBox: {
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    borderRadius: 6,
    padding: 6,
    minHeight: 52,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#8BB881",
  },
  content: {
    fontSize: 11,
    color: "#222222",
    lineHeight: 14,
  },
  footer: {
    marginTop: 4,
    alignItems: "flex-end",
  },
  footerText: {
    fontSize: 8,
    fontWeight: "700",
    color: "#2E4A29",
  },
});
