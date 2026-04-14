import { Image } from "expo-image";
import { router } from "expo-router";
import {
  Bell,
  ChevronRight,
  Edit2,
  LogOut,
  Moon,
  ShieldCheck,
  User,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingBottom: 40 }}
      >
        <View style={styles.header}>
          <View style={styles.imageWrapper}>
            <Image
              // Ganti baris import/require gambar di index.tsx menjadi:
              source={require("../../assets/images/alex.png")}
              style={styles.avatar}
            />
            <TouchableOpacity
              style={styles.editBadge}
              onPress={() => router.push("/edit-profile")}
            >
              <Edit2 size={12} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Alex Rivera</Text>
          <Text style={styles.userEmail}>alex.rivera@smartnote.ai</Text>
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>PREMIUM MEMBER</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>AKUN & PREFERENSI</Text>
          <MenuLink
            icon={User}
            label="Edit Profil"
            onPress={() => router.push("/edit-profile")}
          />
          <MenuLink
            icon={ShieldCheck}
            label="Keamanan"
            onPress={() => router.push("/keamanan")}
          />
          <MenuLink icon={Bell} label="Notifikasi" isLast />
        </View>

        <View style={styles.card}>
          <View style={styles.menuItem}>
            <View style={styles.iconBox}>
              <Moon size={20} color="#007AFF" />
            </View>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.menuText}>Tema (Gelap/Terang)</Text>
              <Text style={styles.subText}>
                {isEnabled ? "Mode Gelap Aktif" : "Mode Terang Aktif"}
              </Text>
            </View>
            <Switch
              value={isEnabled}
              onValueChange={setIsEnabled}
              trackColor={{ false: "#EEE", true: "#7B61FF" }}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <LogOut size={20} color="#C0392B" />
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const MenuLink = ({ icon: Icon, label, isLast, onPress }) => (
  <TouchableOpacity
    style={[styles.menuItem, !isLast && styles.border]}
    onPress={onPress}
  >
    <View style={styles.iconBox}>
      <Icon size={20} color="#007AFF" />
    </View>
    <Text style={styles.menuText}>{label}</Text>
    <ChevronRight size={18} color="#CCC" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F8FB" },
  header: { alignItems: "center", marginTop: 40 },
  imageWrapper: { position: "relative" },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#FFF",
  },
  editBadge: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#007AFF",
    padding: 8,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "#F7F8FB",
  },
  userName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2D3436",
    marginTop: 15,
  },
  userEmail: { fontSize: 14, color: "#636E72" },
  premiumBadge: {
    backgroundColor: "#D6E4FF",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 15,
  },
  premiumText: { fontSize: 11, fontWeight: "bold", color: "#0052CC" },
  card: {
    backgroundColor: "#FFF",
    width: "90%",
    borderRadius: 24,
    padding: 20,
    marginTop: 25,
    elevation: 1,
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#BBB",
    marginBottom: 15,
  },
  menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  border: { borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#F0F7FF",
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "600",
    color: "#2D3436",
  },
  subText: { fontSize: 12, color: "#AAA" },
  logoutBtn: {
    flexDirection: "row",
    backgroundColor: "#FDEAEA",
    width: "90%",
    padding: 20,
    borderRadius: 24,
    marginTop: 25,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  logoutText: { color: "#C0392B", fontWeight: "bold", fontSize: 16 },
});
