import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View, TextInput } from "react-native";
import { palette } from "../../styles/palette";

const defaultAvatar = "https://via.placeholder.com/150";

export default function Profile() {
  const [minTry, setMinTry] = useState(0);
  const [minTime, setMinTime] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState(defaultAvatar);
  const [name, setName] = useState("Monster Destroyer");

  async function saveName(newName: string) {
    setName(newName);

    await AsyncStorage.setItem("name", newName);
  }

  async function loadRecords() {
    const savedMinTry = await AsyncStorage.getItem("minTry");
    const savedName = await AsyncStorage.getItem("name");

    if (savedMinTry !== null) {
      setMinTry(parseInt(savedMinTry) || 0);
    }

    if (savedName !== null) {
      setName(savedName);
    }

    const savedMinTime = await AsyncStorage.getItem("minTime");

    if (savedMinTime !== null) {
      setMinTime(parseInt(savedMinTime) || 0);
    }

    const savedAvatarUrl = await AsyncStorage.getItem("avatarUrl");

    if (savedAvatarUrl !== null) {
      setAvatarUrl(savedAvatarUrl);
    }
  }

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const url = result.assets[0].uri;
      setAvatarUrl(url);
      await AsyncStorage.setItem("avatarUrl", url);
    }
  }

  useFocusEffect(useCallback(() => {
    loadRecords();
  }, []));

  return (
    <View style={styles.page}>
      <View style={styles.box}>
        <Image source={{ uri: avatarUrl }} style={styles.image} />
        <TouchableOpacity style={styles.button} onPress={pickImage}>
          <Text style={styles.buttonText}>Changer la photo</Text>
        </TouchableOpacity>
        <Text style={styles.tag}>JOUEUR</Text>
        <TextInput
          style={styles.name}
          value={name}
          onChangeText={saveName}
        />
      </View>

      <View style={styles.box}>
        <Text style={styles.heading}>Records personnels</Text>

        <View style={styles.row}>
          <View style={styles.item}>
            <Text style={styles.label}>Essais min</Text>
            <Text style={styles.value}>{minTry}</Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.label}>Temps min</Text>
            <Text style={styles.value}>{minTime}s</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: palette.background,
    padding: 20,
    justifyContent: "center",
  },
  box: {
    alignItems: "center",
    backgroundColor: palette.card,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.border,
    marginBottom: 20,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: palette.background,
    marginBottom: 14,
  },
  button: {
    backgroundColor: palette.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonText: {
    color: palette.textLight,
    fontSize: 13,
    fontWeight: "600",
  },
  tag: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    color: palette.primary,
    backgroundColor: palette.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: palette.textDark,
    textAlign: "center",
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
    color: palette.textDark,
    marginBottom: 14,
    alignSelf: "flex-start",
  },
  row: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  item: {
    flex: 1,
    alignItems: "center",
    backgroundColor: palette.primary,
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: palette.textLight,
    opacity: 0.9,
    marginBottom: 6,
  },
  value: {
    fontSize: 24,
    fontWeight: "800",
    color: palette.textLight,
  },
});
