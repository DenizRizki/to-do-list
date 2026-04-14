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

export default function TaskDetailScreen() {
  const { id, title, priority, time, date, desc } = useLocalSearchParams();

  // ===============================
  // ✅ COMPLETE TASK (MASUK ARCHIVE)
  // ===============================
  const handleComplete = async () => {
    try {
      const existingData = await AsyncStorage.getItem("@kinetic_tasks");
      if (existingData) {
        let tasks = JSON.parse(existingData);

        const updatedTasks = tasks.map((t) =>
          String(t.id) === String(id) ? { ...t, completed: true } : t,
        );

        await AsyncStorage.setItem(
          "@kinetic_tasks",
          JSON.stringify(updatedTasks),
        );

        router.replace("/archive");
      }
    } catch (error) {
      Alert.alert("Error", "Gagal menyelesaikan tugas");
    }
  };

  // ===============================
  // ❌ DELETE TASK
  // ===============================
  const handleDelete = () => {
    Alert.alert("Hapus Task", "Apakah kamu yakin ingin menghapus task ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            const existingData = await AsyncStorage.getItem("@kinetic_tasks");
            if (existingData) {
              let tasks = JSON.parse(existingData);

              const filtered = tasks.filter((t) => String(t.id) !== String(id));

              await AsyncStorage.setItem(
                "@kinetic_tasks",
                JSON.stringify(filtered),
              );

              router.replace("/");
            }
          } catch (error) {
            Alert.alert("Error", "Gagal menghapus task");
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kinetic Flow</Text>
        <TouchableOpacity>
          <Edit2 size={20} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* BADGES */}
        <View style={styles.tagsRow}>
          {priority ? (
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>{priority}</Text>
            </View>
          ) : null}
          <View style={styles.workBadge}>
            <Text style={styles.workText}>DEEP WORK</Text>
          </View>
        </View>

        {/* TITLE */}
        <Text style={styles.title}>{title || "Untitled Task"}</Text>

        {/* DATE & TIME */}
        <View style={styles.dateTimeRow}>
          <View style={styles.iconText}>
            <Calendar size={14} color="#555" />
            <Text style={styles.dateText}>
              {date === "today" ? "Today" : "Upcoming"}
            </Text>
          </View>
          <View style={styles.iconText}>
            <Clock size={14} color="#555" />
            <Text style={styles.dateText}>{time || "TBD"}</Text>
          </View>
        </View>

        {/* DESCRIPTION */}
        <Text style={styles.sectionLabel}>PROJECT SCOPE</Text>
        <Text style={styles.descText}>{desc || "Tidak ada deskripsi."}</Text>

        {/* IMAGE */}
        <View style={styles.imagePlaceholder}>
          <Image
            source={require("../assets/images/icon.png")}
            style={{ width: 100, height: 100 }}
            contentFit="contain"
          />
        </View>

        {/* ROADMAP */}
        <Text style={styles.sectionLabel}>EXECUTION ROADMAP</Text>

        <View style={styles.roadmapCard}>
          <CheckCircle2 size={20} color="#7B61FF" />
          <Text style={styles.roadmapTextActive}>Initial Review</Text>
        </View>

        <View style={styles.roadmapCard}>
          <View style={styles.emptyCircle} />
          <Text style={styles.roadmapText}>Main Execution</Text>
          <Paperclip size={16} color="#7B61FF" />
        </View>

        <TouchableOpacity>
          <Text style={styles.addSubtask}>+ Add Subtask</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        {/* DELETE */}
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Trash2 size={20} color="#FF4D4D" />
        </TouchableOpacity>

        {/* COMPLETE */}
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
    padding: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E1E1E",
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  tagsRow: {
    flexDirection: "row",
    marginBottom: 15,
    gap: 10,
  },

  priorityBadge: {
    backgroundColor: "#FFD1E3",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },

  priorityText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#D81B60",
  },

  workBadge: {
    backgroundColor: "#D6E4FF",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },

  workText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0052CC",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2D3436",
    marginBottom: 15,
  },

  dateTimeRow: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 30,
  },

  iconText: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  dateText: {
    fontSize: 12,
    color: "#555",
  },

  sectionLabel: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#888",
    marginBottom: 10,
    marginTop: 10,
    letterSpacing: 1,
  },

  descText: {
    fontSize: 15,
    color: "#444",
    marginBottom: 25,
  },

  imagePlaceholder: {
    backgroundColor: "#333",
    height: 200,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  roadmapCard: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },

  emptyCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#CCC",
  },

  roadmapTextActive: {
    flex: 1,
    marginLeft: 15,
    fontWeight: "500",
  },

  roadmapText: {
    flex: 1,
    marginLeft: 15,
  },

  addSubtask: {
    color: "#7B61FF",
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 30,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 20,
    gap: 15,
    backgroundColor: "#F8F9FD",
    borderTopWidth: 1,
    borderColor: "#EEE",
  },

  completeBtn: {
    flex: 1,
    backgroundColor: "#7B61FF",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 10,
  },

  completeBtnText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  deleteBtn: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FF4D4D",
    backgroundColor: "#FFF",
  },
});
