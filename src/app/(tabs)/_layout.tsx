import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="collection" options={{ title: "Ma collection" }} />
      <Tabs.Screen name="index" options={{ title: "Acceuil" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
