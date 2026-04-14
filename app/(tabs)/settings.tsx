import { router } from "expo-router";
import {
    ChevronLeft,
    ChevronRight,
    Globe,
    Info,
    Palette,
    ShieldCheck,
    User,
} from "lucide-react-native";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.label}>PERSONALIZE WORKSPACE</Text>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>
          Refine your creative environment. Manage your identity, visual
          preferences, and localized experience within the digital atelier.
        </Text>

        {/* SECTION AKUN */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconCircleBlue}>
              <User size={20} color="#0052CC" />
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.sectionTitle}>Akun</Text>
              <Text style={styles.sectionSub}>
                Manage your profile and subscription status
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.menuItem}>
            <User size={18} color="#555" />
            <Text style={styles.menuText}>Informasi Profil</Text>
            <ChevronRight size={18} color="#CCC" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <ShieldCheck size={18} color="#555" />
            <Text style={styles.menuText}>Keamanan</Text>
            <ChevronRight size={18} color="#CCC" />
          </TouchableOpacity>
        </View>

        {/* SECTION TAMPILAN */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconCircleBlue}>
              <Palette size={20} color="#0052CC" />
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.sectionTitle}>Tampilan</Text>
              <Text style={styles.sectionSub}>
                Customize themes and typography
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.themeButton}>
            <Text style={styles.themeButtonText}>Buka Galeri Tema →</Text>
          </TouchableOpacity>

          <View style={styles.themePreview}>
            <Image
              source={{
                uri: "https://via.placeholder.com/300x150/888/fff?text=Theme+Preview",
              }}
              style={styles.previewImage}
            />
            <View style={styles.previewOverlay}>
              <View style={styles.previewLineLong} />
              <View style={styles.previewLineShort} />
            </View>
          </View>
        </View>

        {/* BAHASA */}
        <View style={styles.simpleCard}>
          <View style={styles.iconCircleBlue}>
            <Globe size={20} color="#0052CC" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.sectionTitle}>Bahasa</Text>
            <Text style={styles.sectionSub}>Indonesia (ID)</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.ubahText}>Ubah</Text>
          </TouchableOpacity>
        </View>

        {/* TENTANG APLIKASI */}
        <TouchableOpacity style={styles.simpleCard}>
          <View style={styles.iconCircleGray}>
            <Info size={20} color="#555" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
            <Text style={styles.sectionSub}>v2.4.0 • Enterprise Edition</Text>
          </View>
          <ChevronRight size={18} color="#CCC" />
        </TouchableOpacity>

        {/* FOOTER LOGO */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>SmartNote</Text>
          <Text style={styles.footerTagline}>
            DESIGNED FOR DIGITAL CRAFTSMEN
          </Text>
          <View style={styles.footerLinks}>
            <Text style={styles.link}>Privacy</Text>
            <Text style={styles.link}>Terms</Text>
            <Text style={styles.link}>Support</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FD" },
  header: { paddingHorizontal: 20, paddingTop: 10 },
  scrollContent: { paddingHorizontal: 25, paddingBottom: 50 },
  label: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0052CC",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#2D3436",
    marginBottom: 12,
  },
  subtitle: { fontSize: 14, color: "#666", lineHeight: 20, marginBottom: 30 },

  sectionCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  iconCircleBlue: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E6F0FF",
    justifyContent: "center",
    alignItems: "center",
  },
  iconCircleGray: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EEE",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#2D3436" },
  sectionSub: { fontSize: 12, color: "#888" },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F5",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    gap: 12,
  },
  menuText: { flex: 1, fontSize: 14, fontWeight: "600", color: "#333" },

  themeButton: {
    backgroundColor: "#0052CC",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 15,
  },
  themeButtonText: { color: "#FFF", fontWeight: "bold", fontSize: 14 },

  themePreview: {
    height: 120,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#333",
  },
  previewImage: { width: "100%", height: "100%", opacity: 0.6 },
  previewOverlay: { position: "absolute", bottom: 15, left: 15, right: 15 },
  previewLineLong: {
    height: 8,
    backgroundColor: "#0052CC",
    width: "40%",
    borderRadius: 4,
    marginBottom: 6,
  },
  previewLineShort: {
    height: 6,
    backgroundColor: "#FFF",
    width: "25%",
    borderRadius: 4,
    opacity: 0.5,
  },

  simpleCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F5",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },
  ubahText: { color: "#0052CC", fontWeight: "bold" },

  footer: { marginTop: 40, alignItems: "center" },
  footerBrand: { fontSize: 18, fontWeight: "700", color: "#AAA" },
  footerTagline: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#CCC",
    marginTop: 4,
  },
  footerLinks: { flexDirection: "row", gap: 20, marginTop: 10 },
  link: { fontSize: 12, color: "#AAA" },
});
