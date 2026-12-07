import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="card" options={{ title: "card" }} />
      <Tabs.Screen name="home" options={{ title: "home" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
      {/* <Tabs.Screen name="settings" options={{ title: "Settings" }} /> */}
    </Tabs>
  );
}
