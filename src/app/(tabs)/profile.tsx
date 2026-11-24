import { StyleSheet, View, Image, Text } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const palette = {
  primary: "#355E49",
  secondary: "#65706A",
  accent: "#E2E8E2",
  text: "#242B28",
};

export default function Profile() {

  const [minTry, setMinTry] = useState(0);
  const [minTime, setMinTime] = useState(0);

  async function loadMinTry() {

    const storedMinTry = await AsyncStorage.getItem("minTry");
    if (storedMinTry !== null) {
      setMinTry(parseInt(storedMinTry));
    }
  }

  async function loadMinTime() {
    const storedMinTime = await AsyncStorage.getItem("minTime");
    if (storedMinTime !== null) {
      setMinTime(parseInt(storedMinTime));
    }
  }

  useEffect(() => {
    loadMinTry();
    loadMinTime();
  }, []);

  return (
    <View style={styles.container}>
      {/* Profile content */}
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: "https://via.placeholder.com/150" }}
          style={styles.image}
        />
        <Text style={styles.username}>Monster Destroyer</Text>
      </View>

      {/* Records */}
      <View style={styles.recordsContainer}>
        <Text style={styles.recordsTitle}>All personnal records</Text>

        <View style={styles.recordsBoxContainer}>
          <View style={styles.recordBox}>
            <Text style={styles.title}>try record:</Text>
            <Text style={styles.number}>{minTry}</Text>
          </View>
          <View style={styles.recordBox}>
            <Text style={styles.title}>Time record:</Text>
            <Text style={styles.number}>{minTime}s</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 16,
    backgroundColor: palette.accent,
  },
  profileContainer: {
    alignItems: "center",
    backgroundColor: palette.secondary,
    padding: 24,
    borderRadius: 8,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 16,
  },
  username: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    color: palette.text,
  },
  recordsContainer: {
    marginTop: 32,
    width: "100%",
    backgroundColor: palette.accent,
    padding: 16,
    borderRadius: 8,
  },
  recordsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: palette.text,
  },
  recordsBoxContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  recordBox: {
    alignItems: "center",
    backgroundColor: palette.primary,
    padding: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    color: palette.text,
  },
  number: {
    fontSize: 16,
    fontWeight: "bold",
    color: palette.text,
  },
});
