import { Image } from "expo-image";
import { router } from "expo-router";
import {
    Camera,
    CheckCircle2,
    ChevronLeft,
    Globe,
    Palette,
} from "lucide-react-native";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfile() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <Image
          // Ganti baris import/require gambar di index.tsx menjadi:
          source={require("../assets/images/alex.png")}
          style={styles.smallHeaderAvatar}
        />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.avatarSection}>
          <View style={styles.imageWrapper}>
            <Image
              source={require("../assets/images/alex.png")}
              style={styles.bigAvatar}
            />
            <TouchableOpacity style={styles.cameraBtn}>
              <Camera size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.memberText}>MEMBER SINCE 2023</Text>
          <Text style={styles.hintText}>Recommended: 1000 x 1000px</Text>
        </View>

        <InputGroup label="NAMA LENGKAP" value="Alex Rivers" />
        <InputGroup label="EMAIL ADDRESS" value="alex.rivers@atelier.digital" />
        <InputGroup
          label="BIO"
          value="Digital Curator & Minimalist Architect. Crafting experiences that breathe in the Digital Atelier. Notes are the seeds of tomorrow's structures."
          multiline
        />

        <View style={styles.row}>
          <SmallCard label="LOCATION" value="Copenhagen, DK" icon={Globe} />
          <SmallCard label="THEME" value="Azure Light" icon={Palette} />
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.discardBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.discardText}>Discard Changes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => router.back()}
          >
            <CheckCircle2 size={20} color="#FFF" />
            <Text style={styles.saveText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const InputGroup = ({ label, value, multiline }) => (
  <View style={styles.inputBox}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.field}>
      <TextInput
        defaultValue={value}
        multiline={multiline}
        style={[
          styles.input,
          multiline && { height: 100, textAlignVertical: "top" },
        ]}
      />
    </View>
  </View>
);

const SmallCard = ({ label, value, icon: Icon }) => (
  <View style={styles.smallCard}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.smallRow}>
      <Text style={styles.smallVal}>{value}</Text>
      <Icon size={16} color="#AAA" />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F8FB" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  headerTitle: { fontSize: 22, fontWeight: "800" },
  smallHeaderAvatar: { width: 34, height: 34, borderRadius: 17 },
  avatarSection: { alignItems: "center", marginVertical: 20 },
  imageWrapper: { position: "relative" },
  bigAvatar: { width: 160, height: 160, borderRadius: 45 },
  cameraBtn: {
    position: "absolute",
    bottom: 10,
    right: -10,
    backgroundColor: "#007AFF",
    padding: 12,
    borderRadius: 25,
    borderWidth: 4,
    borderColor: "#F7F8FB",
  },
  memberText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#888",
    marginTop: 15,
  },
  hintText: { fontSize: 9, color: "#CCC", marginTop: 5 },
  inputBox: { marginBottom: 20 },
  label: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 8,
  },
  field: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    elevation: 1,
  },
  input: { fontSize: 16, fontWeight: "600", color: "#333" },
  row: { flexDirection: "row", gap: 15, marginBottom: 30 },
  smallCard: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 15,
    elevation: 1,
  },
  smallRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 5,
  },
  smallVal: { fontSize: 14, fontWeight: "600" },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  discardBtn: { flex: 1, alignItems: "center" },
  discardText: { color: "#888", fontWeight: "bold" },
  saveBtn: {
    flex: 1.5,
    backgroundColor: "#007AFF",
    flexDirection: "row",
    padding: 18,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  saveText: { color: "#FFF", fontWeight: "bold", fontSize: 16 },
});
