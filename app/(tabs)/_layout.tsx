import { Tabs } from "expo-router";
import { Archive, LayoutGrid, User } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // Menghilangkan header bawaan sistem
        tabBarActiveTintColor: "#7B61FF",
        tabBarStyle: {
          height: 70,
          paddingBottom: 12,
          paddingTop: 8,
          backgroundColor: "#FFF",
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Tasks",
          tabBarIcon: ({ color }) => <LayoutGrid size={24} color={color} />,
        }}
      />

      {/* Tab ARCHIVE (Menggantikan Explore) */}
      <Tabs.Screen
        name="archive"
        options={{
          title: "Archive",
          tabBarIcon: ({ color }) => <Archive size={24} color={color} />,
        }}
      />

      {/* Tab ARCHIVE (Menggantikan Explore) */}
      <Tabs.Screen
        name="explore"
        options={{
          href: null, // Ini yang membuat tab 'Add' tidak muncul di bawah
        }}
      />

      {/* Tab ADD (Disembunyikan dari Bottom Bar) */}
      <Tabs.Screen
        name="add"
        options={{
          href: null, // Ini yang membuat tab 'Add' tidak muncul di bawah
        }}
      />

      {/* Tab ADD (Disembunyikan dari Bottom Bar) */}
      <Tabs.Screen
        name="settings"
        options={{
          href: null, // Ini yang membuat tab 'Add' tidak muncul di bawah
        }}
      />

      {/* Tab ADD (Disembunyikan dari Bottom Bar) */}
      <Tabs.Screen
        name="keamanan"
        options={{
          href: null, // Ini yang membuat tab 'Add' tidak muncul di bawah
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
