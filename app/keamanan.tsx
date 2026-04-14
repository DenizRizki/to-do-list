import { router } from "expo-router";
import {
    ChevronLeft,
    History,
    Key,
    Laptop,
    Lock,
    LogOut,
    Mail,
    ShieldCheck,
    Smartphone,
    Tablet,
} from "lucide-react-native";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SecurityScreen() {
  const [is2FAEnabled, setIs2FAEnabled] = React.useState(true);

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER NAVIGATION */}
      <View style={styles.headerNav}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Pusat{"\n"}Keamanan</Text>
        <Text style={styles.mainSubtitle}>
          Lindungi catatan dan ide kreatif Anda dengan protokol keamanan tingkat
          lanjut.
        </Text>

        {/* UBAH KATA SANDI */}
        <View style={styles.card}>
          <View style={styles.iconCircleBlue}>
            <Key size={20} color="#0052CC" />
          </View>
          <Text style={styles.cardTitle}>Ubah Kata Sandi</Text>
          <Text style={styles.cardDesc}>
            Terakhir diperbarui 3 bulan yang lalu. Gunakan kombinasi simbol dan
            angka untuk keamanan maksimal.
          </Text>
          <TouchableOpacity>
            <Text style={styles.linkText}>Perbarui Sekarang →</Text>
          </TouchableOpacity>
        </View>

        {/* OTENTIKASI DUA FAKTOR (2FA) */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.iconCircleBlue}>
              <ShieldCheck size={20} color="#0052CC" />
            </View>
            <Switch
              value={is2FAEnabled}
              onValueChange={setIs2FAEnabled}
              trackColor={{ false: "#DDD", true: "#0052CC" }}
            />
          </View>
          <Text style={styles.cardTitle}>Otentikasi Dua Faktor (2FA)</Text>
          <Text style={styles.cardDesc}>
            Tambahkan lapisan keamanan ekstra pada akun Anda dengan kode
            verifikasi dari perangkat seluler.
          </Text>
          <View style={styles.statusBadge}>
            <ShieldCheck size={14} color="#0052CC" />
            <Text style={styles.statusText}>AKTIF: GOOGLE AUTHENTICATOR</Text>
          </View>
        </View>

        {/* PERANGKAT TERHUBUNG */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionHeading}>Perangkat{"\n"}Terhubung</Text>
            <TouchableOpacity>
              <Text style={styles.logoutAllText}>Keluar dari Semua Sesi</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.cardDesc}>
            Kelola perangkat yang memiliki akses ke akun SmartNote Anda.
          </Text>

          {/* Device Items */}
          <View style={styles.deviceItem}>
            <View style={styles.deviceIconBox}>
              <Laptop size={20} color="#555" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.deviceName}>MacBook Pro 14"</Text>
                <View style={styles.currentBadge}>
                  <Text style={styles.currentText}>SESI INI</Text>
                </View>
              </View>
              <Text style={styles.deviceLoc}>
                Jakarta, Indonesia • Safari di macOS Sonoma
              </Text>
            </View>
            <LogOut size={18} color="#AAA" />
          </View>

          <View style={styles.deviceItem}>
            <View style={styles.deviceIconBox}>
              <Smartphone size={20} color="#555" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.deviceName}>iPhone 15 Pro</Text>
              <Text style={styles.deviceLoc}>
                Bandung, Indonesia • SmartNote App v2.4.1
              </Text>
            </View>
            <LogOut size={18} color="#AAA" />
          </View>

          <View style={[styles.deviceItem, { borderBottomWidth: 0 }]}>
            <View style={styles.deviceIconBox}>
              <Tablet size={20} color="#555" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.deviceName}>iPad Pro 12.9"</Text>
              <Text style={styles.deviceLoc}>
                Jakarta, Indonesia • SmartNote App v2.4.1
              </Text>
            </View>
            <LogOut size={18} color="#AAA" />
          </View>
        </View>

        {/* LOG AKTIVITAS */}
        <View style={styles.simpleCard}>
          <History size={20} color="#555" />
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={styles.deviceName}>Log Aktivitas</Text>
            <Text style={styles.deviceLoc}>
              Lihat riwayat login dan perubahan keamanan akun Anda.
            </Text>
            <TouchableOpacity>
              <Text style={styles.actionLink}>LIHAT LOG</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ENKRIPSI DATA */}
        <View style={styles.simpleCard}>
          <Lock size={20} color="#555" />
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={styles.deviceName}>Enkripsi Data</Text>
            <Text style={styles.deviceLoc}>
              Aktifkan enkripsi end-to-end untuk catatan sensitif Anda.
            </Text>
            <TouchableOpacity>
              <Text style={styles.actionLink}>KONFIGURASI</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* NOTIFIKASI LOGIN */}
        <View style={styles.simpleCard}>
          <Mail size={20} color="#555" />
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={styles.deviceName}>Notifikasi Login</Text>
            <Text style={styles.deviceLoc}>
              Dapatkan peringatan instan jika ada akses mencurigakan.
            </Text>
            <TouchableOpacity>
              <Text style={styles.actionLink}>ATUR NOTIFIKASI</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* HELP SECTION */}
        <View style={styles.helpCenter}>
          <Text style={styles.helpTitle}>Butuh Bantuan?</Text>
          <Text style={styles.helpSubtitle}>
            Hubungi tim dukungan kami jika Anda menemukan aktivitas yang tidak
            sah.
          </Text>
          <View style={styles.helpButtons}>
            <TouchableOpacity style={styles.btnGray}>
              <Text style={styles.btnGrayText}>Pusat Bantuan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnBlue}>
              <Text style={styles.btnBlueText}>Kontak Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FD" },
  headerNav: { padding: 20 },
  scrollContent: { paddingHorizontal: 25, paddingBottom: 50 },
  mainTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2D3436",
    lineHeight: 40,
  },
  mainSubtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 20,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    elevation: 1,
  },
  iconCircleBlue: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#E6F0FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3436",
    marginBottom: 8,
  },
  cardDesc: { fontSize: 13, color: "#888", lineHeight: 18, marginBottom: 15 },
  linkText: { color: "#0052CC", fontWeight: "700", fontSize: 14 },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F3F5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#666",
    letterSpacing: 0.5,
  },

  sectionHeading: { fontSize: 20, fontWeight: "800", color: "#2D3436" },
  logoutAllText: {
    color: "#D63031",
    fontWeight: "700",
    fontSize: 12,
    textAlign: "right",
  },

  deviceItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  deviceIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#F1F3F5",
    justifyContent: "center",
    alignItems: "center",
  },
  deviceName: { fontSize: 15, fontWeight: "700", color: "#333" },
  deviceLoc: { fontSize: 11, color: "#999", marginTop: 2 },
  currentBadge: {
    backgroundColor: "#E6F0FF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  currentText: { fontSize: 9, fontWeight: "800", color: "#0052CC" },

  simpleCard: {
    flexDirection: "row",
    backgroundColor: "#F1F3F5",
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
  },
  actionLink: {
    color: "#0052CC",
    fontWeight: "800",
    fontSize: 11,
    marginTop: 10,
    letterSpacing: 0.5,
  },

  helpCenter: { marginTop: 40, alignItems: "center" },
  helpTitle: { fontSize: 16, fontWeight: "700", color: "#333" },
  helpSubtitle: {
    fontSize: 12,
    color: "#888",
    textAlign: "center",
    marginTop: 5,
    paddingHorizontal: 20,
  },
  helpButtons: { flexDirection: "row", gap: 15, marginTop: 20 },
  btnGray: {
    backgroundColor: "#DDD",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  btnGrayText: { fontWeight: "700", color: "#555" },
  btnBlue: {
    backgroundColor: "#0052CC",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  btnBlueText: { fontWeight: "700", color: "#FFF" },
});
