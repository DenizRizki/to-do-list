import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { router, useFocusEffect } from "expo-router";
import { Calendar, Plus, Settings } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const storedTasks = await AsyncStorage.getItem("@kinetic_tasks");
      if (storedTasks !== null) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      Alert.alert("Error", "Gagal memuat daftar tugas.");
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, []),
  );

  const activeTasks = tasks.filter((task) => !task.completed);

  // KEMUDIAN UPDATE FILTER TODAY & UPCOMING AGAR MENGGUNAKAN activeTasks:
  const todayTasks = activeTasks.filter((t) => t.date === "today");
  const upcomingTasks = activeTasks.filter((t) => t.date === "upcoming");
  // UI ONLY LOGIC: Persentase statis/simulasi agar UI terlihat penuh
  const totalTasks = tasks.length;
  const percentage = totalTasks > 0 ? 84 : 0; // Hardcoded 84% sesuai desain gambar
  const completedCount = totalTasks > 0 ? 5 : 0; // Hardcoded 5 of 6 sesuai desain gambar

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Image
            source={require("../../assets/images/alex.png")}
            style={styles.miniAvatar}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alex Rivera</Text>
        <TouchableOpacity onPress={() => router.push("/settings")}>
          <Settings size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#7B61FF" style={{ flex: 1 }} />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* DAILY MOMENTUM SECTION */}
          <Text style={styles.sectionLabel}>DAILY MOMENTUM</Text>
          <View style={styles.momentumRow}>
            <Text style={styles.momentumPercent}>{percentage}%</Text>
            <View style={{ marginLeft: 15, justifyContent: "center" }}>
              <Text style={styles.focusingText}>Focusing</Text>
              <Text style={styles.taskCount}>
                {completedCount} of {totalTasks > 0 ? 6 : 0} tasks done
              </Text>
            </View>
          </View>

          {/* TODAY TASKS */}
          <View style={styles.sectionHeader}>
            <Text style={styles.todayTitle}>Today</Text>
            <View style={styles.taskBadge}>
              <Text style={styles.taskBadgeText}>
                {todayTasks.length} TASKS
              </Text>
            </View>
          </View>

          {todayTasks.length === 0 ? (
            <Text style={styles.emptyText}>No tasks for today.</Text>
          ) : (
            todayTasks.map((task) => (
              <TouchableOpacity
                key={task.id}
                style={styles.taskCard}
                onPress={() =>
                  router.push({ pathname: "/task-detail", params: task })
                }
              >
                <View
                  style={[
                    styles.priorityBadge,
                    {
                      backgroundColor:
                        task.priority === "HIGH PRIORITY"
                          ? "#FDE1F3"
                          : "#E0F2F1",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.priorityText,
                      {
                        color:
                          task.priority === "HIGH PRIORITY"
                            ? "#C0392B"
                            : "#00796B",
                      },
                    ]}
                  >
                    {task.priority}
                  </Text>
                </View>
                <View style={styles.taskRow}>
                  <View style={styles.checkbox} />
                  <Text style={styles.taskName}>{task.title}</Text>
                </View>
                <Text style={styles.taskTime}>{task.time} AM</Text>
              </TouchableOpacity>
            ))
          )}

          {/* UPCOMING TASKS */}
          <View style={styles.sectionHeader}>
            <Text style={styles.todayTitle}>Upcoming</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {upcomingTasks.map((task) => (
            <View key={task.id} style={styles.upcomingCard}>
              <View style={styles.upcomingHeader}>
                <Text style={styles.upcomingLabel}>TOMORROW</Text>
                <Calendar size={18} color="#7B61FF" />
              </View>
              <Text style={styles.upcomingTitle}>{task.title}</Text>
              <Text style={styles.upcomingDesc}>{task.desc}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* FAB: Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push("/add")}>
        <Plus size={30} color="#FFF" />
      </TouchableOpacity>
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
  miniAvatar: { width: 40, height: 40, borderRadius: 20 },
  headerTitle: { fontSize: 18, fontWeight: "800", color: "#1E1E1E" },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 150 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#888",
    marginTop: 20,
  },
  momentumRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  momentumPercent: { fontSize: 72, fontWeight: "800", color: "#2D3436" },
  focusingText: { fontSize: 18, fontWeight: "bold", color: "#7B61FF" },
  taskCount: { fontSize: 14, color: "#888" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 15,
  },
  todayTitle: { fontSize: 24, fontWeight: "800", color: "#2D3436" },
  taskBadge: {
    backgroundColor: "#EAECEF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  taskBadgeText: { fontSize: 10, fontWeight: "bold", color: "#888" },
  taskCard: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 24,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  priorityBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  priorityText: { fontSize: 10, fontWeight: "bold" },
  taskRow: { flexDirection: "row", alignItems: "center" },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderColor: "#DDD",
    borderWidth: 2,
    marginRight: 15,
  },
  taskName: { fontSize: 18, fontWeight: "600", color: "#2D3436" },
  taskTime: { fontSize: 13, color: "#888", marginTop: 8, marginLeft: 39 },
  seeAll: { color: "#7B61FF", fontWeight: "bold" },
  upcomingCard: {
    backgroundColor: "#EDF1F7",
    padding: 20,
    borderRadius: 24,
    marginBottom: 15,
  },
  upcomingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  upcomingLabel: { fontSize: 10, fontWeight: "bold", color: "#888" },
  upcomingTitle: { fontSize: 18, fontWeight: "700", color: "#2D3436" },
  upcomingDesc: { fontSize: 14, color: "#666", marginTop: 6 },
  emptyText: {
    color: "#AAA",
    fontStyle: "italic",
    textAlign: "center",
    marginVertical: 20,
  },
  fab: {
    position: "absolute",
    bottom: 100, // Dinaikkan supaya tidak tertutup Nav Bar
    right: 20,
    backgroundColor: "#7B61FF",
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    zIndex: 10,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#FFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    paddingBottom: 20,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  navText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#A0A0A0",
    marginTop: 4,
  },
});
