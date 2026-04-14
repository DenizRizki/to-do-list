import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        // Ini akan menghapus header bawaan di SEMUA halaman
        headerShown: false,
      }}
    />
  );
}
