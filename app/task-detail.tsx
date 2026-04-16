import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Edit2,
  Paperclip,
  Trash2,
} from "lucide-react-native";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type PriorityType = "HIGH PRIORITY" | "MEDIUM" | "LOW";

export default function TaskDetailScreen() {
  const { id, title, priority, time, date, desc } = useLocalSearchParams();
  const getPriorityStyle = (p: string | string[]) => {
    switch (String(p).toUpperCase()) {
      case "HIGH PRIORITY":
        return { bg: "#FDE1F3", text: "#C0392B" };
      case "MEDIUM":
        return { bg: "#FFF4E5", text: "#D68910" };
      default:
        return { bg: "#E0F2F1", text: "#00796B" };
    }
  };

  const pStyle = getPriorityStyle(priority || "LOW");

  const handleComplete = async () => {
    try {
      const existingData = await AsyncStorage.getItem("@kinetic_tasks");
      if (existingData) {
        let tasks = JSON.parse(existingData);
        const updatedTasks = tasks.map((t: any) =>
          String(t.id) === String(id) ? { ...t, completed: true } : t,
        );

        await AsyncStorage.setItem(
          "@kinetic_tasks",
          JSON.stringify(updatedTasks),
        );

        Alert.alert("Success", "Task moved to archive! 🎉", [
          { text: "OK", onPress: () => router.replace("/archive") },
        ]);
      }
    } catch (error) {
      Alert.alert("Error", "Gagal menyelesaikan tugas");
    }
  };

  const handleDelete = () => {
    Alert.alert("Hapus Task", "Data yang dihapus tidak bisa dikembalikan.", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            const data = await AsyncStorage.getItem("@kinetic_tasks");
            if (data) {
              const filtered = JSON.parse(data).filter(
                (t: any) => String(t.id) !== String(id),
              );
              await AsyncStorage.setItem(
                "@kinetic_tasks",
                JSON.stringify(filtered),
              );
              router.replace("/");
            }
          } catch (e) {
            Alert.alert("Error", "Gagal menghapus task");
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.roundBtn} onPress={() => router.back()}>
          <ChevronLeft size={24} color="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Task Details</Text>

        <TouchableOpacity
          style={styles.roundBtn}
          onPress={() =>
            router.push({
              pathname: "/new-task",
              params: { id, isEditing: "true" },
            })
          }
        >
          <Edit2 size={20} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tagsRow}>
          <View style={[styles.priorityBadge, { backgroundColor: pStyle.bg }]}>
            <Text style={[styles.priorityText, { color: pStyle.text }]}>
              {String(priority || "LOW").toUpperCase()}
            </Text>
          </View>
          <View style={styles.workBadge}>
            <Text style={styles.workText}>DEEP WORK</Text>
          </View>
        </View>
        <Text style={styles.title}>{title || "Untitled Task"}</Text>

        <View style={styles.dateTimeRow}>
          <View style={styles.iconInfoBox}>
            <Calendar size={16} color="#7B61FF" />
            <Text style={styles.infoLabel}>
              {date === "today" ? "Today" : "Upcoming"}
            </Text>
          </View>
          <View style={styles.iconInfoBox}>
            <Clock size={16} color="#7B61FF" />
            <Text style={styles.infoLabel}>{time || "TBD"}</Text>
          </View>
        </View>

        <View style={styles.divider} />
        <Text style={styles.sectionLabel}>PROJECT SCOPE</Text>
        <Text style={styles.descText}>
          {desc || "No detailed description provided for this mission."}
        </Text>
        <View style={styles.imagePlaceholder}>
          <Image
            source={require("../assets/images/icon.png")}
            style={styles.previewImg}
            contentFit="contain"
          />
          <Text style={styles.imgLabel}>Blueprint_v1.png</Text>
        </View>

        <Text style={styles.sectionLabel}>EXECUTION ROADMAP</Text>
        <View style={styles.roadmapContainer}>
          <View style={styles.roadmapCard}>
            <CheckCircle2 size={20} color="#7B61FF" />
            <Text style={styles.roadmapTextActive}>
              Initial Review & Planning
            </Text>
          </View>
          <View style={styles.roadmapCard}>
            <View style={styles.emptyCircle} />
            <Text style={styles.roadmapText}>Main Execution Stage</Text>
            <Paperclip size={16} color="#BBB" />
          </View>
        </View>

        <TouchableOpacity style={styles.addSubtaskBtn}>
          <Text style={styles.addSubtaskText}>+ Add Step to Roadmap</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Trash2 size={22} color="#FF4D4D" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.completeBtn} onPress={handleComplete}>
          <CheckCircle2 size={20} color="#FFF" />
          <Text style={styles.completeBtnText}>Mark as Complete</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FD" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#888",
    letterSpacing: 0.5,
  },
  roundBtn: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  content: { padding: 25, paddingBottom: 130 },
  tagsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  priorityText: { fontSize: 10, fontWeight: "900" },
  workBadge: {
    backgroundColor: "#E8EAFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  workText: { fontSize: 10, fontWeight: "900", color: "#7B61FF" },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#1E1E1E",
    marginBottom: 20,
    lineHeight: 40,
  },
  dateTimeRow: { flexDirection: "row", gap: 20, marginBottom: 25 },
  iconInfoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFF",
    padding: 10,
    borderRadius: 12,
    elevation: 1,
  },
  infoLabel: { fontSize: 13, fontWeight: "600", color: "#555" },
  divider: { height: 1, backgroundColor: "#EEE", marginBottom: 25 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#BBB",
    marginBottom: 12,
    letterSpacing: 1.5,
  },
  descText: { fontSize: 16, color: "#555", lineHeight: 26, marginBottom: 30 },
  imagePlaceholder: {
    backgroundColor: "#1E1E1E",
    height: 180,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 35,
    overflow: "hidden",
  },
  previewImg: { width: 60, height: 60, opacity: 0.8 },
  imgLabel: { color: "#777", fontSize: 12, marginTop: 10, fontWeight: "500" },
  roadmapContainer: { gap: 12 },
  roadmapCard: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  emptyCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#DDD",
  },
  roadmapTextActive: {
    flex: 1,
    marginLeft: 15,
    fontWeight: "700",
    color: "#1E1E1E",
  },
  roadmapText: { flex: 1, marginLeft: 15, fontWeight: "500", color: "#AAA" },
  addSubtaskBtn: { marginTop: 15, alignSelf: "flex-start" },
  addSubtaskText: { color: "#7B61FF", fontWeight: "800", fontSize: 14 },
  footer: {
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    padding: 25,
    gap: 15,
    backgroundColor: "rgba(248, 249, 253, 0.95)",
    borderTopWidth: 1,
    borderColor: "#F0F0F0",
  },
  completeBtn: {
    flex: 1,
    backgroundColor: "#7B61FF",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
    borderRadius: 22,
    gap: 12,
    elevation: 8,
    shadowColor: "#7B61FF",
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  completeBtnText: { color: "#FFF", fontWeight: "800", fontSize: 16 },
  deleteBtn: {
    width: 60,
    height: 60,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FF4D4D",
    backgroundColor: "#FFF",
  },
});
