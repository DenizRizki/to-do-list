import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { ArrowLeft, CheckCircle2, Zap } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
interface Task {
  id: string;
  title: string;
  desc?: string;
  completed: boolean;
  date: string;
  completedAt?: string;
}

export default function ArchiveScreen() {
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const loadHistory = async () => {
    try {
      setIsLoading(true);
      const data = await AsyncStorage.getItem("@kinetic_tasks");
      if (data) {
        const allTasks: Task[] = JSON.parse(data);
        const filtered = allTasks.filter((task) => task.completed);
        setCompletedTasks(filtered);
      }
    } catch (e) {
      console.error("Gagal memuat history", e);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, []),
  );

  const groupedTasks = useMemo(() => {
    return {
      today: completedTasks.filter((t) => t.date === "today"),
      yesterday: completedTasks.filter((t) => t.date === "yesterday"),
      earlier: completedTasks.filter(
        (t) => t.date !== "today" && t.date !== "yesterday",
      ),
    };
  }, [completedTasks]);

  const TaskItem = ({ item }: { item: Task }) => (
    <View style={styles.taskCard}>
      <View style={styles.checkIconWrapper}>
        <CheckCircle2 size={20} color="#7B61FF" />
      </View>
      <View style={styles.taskInfo}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskDesc}>
          {item.desc || "Completed successfully"}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerNav}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.titleSection}>
          <Text style={styles.subtitle}>TASK HISTORY</Text>
          <Text style={styles.mainTitle}>Completed</Text>
          <Text style={styles.totalText}>
            {completedTasks.length} Tasks Finished in total
          </Text>
        </View>

        {isLoading ? (
          <ActivityIndicator color="#7B61FF" style={{ marginTop: 50 }} />
        ) : (
          <>
            {groupedTasks.today.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Today</Text>
                {groupedTasks.today.map((task) => (
                  <TaskItem key={task.id} item={task} />
                ))}
              </View>
            )}

            {groupedTasks.yesterday.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Yesterday</Text>
                {groupedTasks.yesterday.map((task) => (
                  <TaskItem key={task.id} item={task} />
                ))}
              </View>
            )}

            {groupedTasks.earlier.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Earlier</Text>
                {groupedTasks.earlier.map((task) => (
                  <TaskItem key={task.id} item={task} />
                ))}
              </View>
            )}

            {completedTasks.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  No completed tasks yet. Keep going! 💪
                </Text>
              </View>
            )}
          </>
        )}

        <View style={styles.efficiencyCard}>
          <View style={styles.efficiencyHeader}>
            <Zap size={16} color="#CFCBFF" fill="#CFCBFF" />
            <Text style={styles.efficiencySmall}>EFFICIENCY REPORT</Text>
          </View>
          <Text style={styles.efficiencyBig}>
            You're {completedTasks.length > 5 ? "15%" : "5%"} more productive
            than last week.
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>STREAK</Text>
              <Text style={styles.statValue}>12 Days</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>VELOCITY</Text>
              <Text style={styles.statValue}>4.2 Tasks/Day</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F8FB" },
  headerNav: { paddingHorizontal: 10, paddingTop: 10 },
  backButton: { padding: 10 },
  content: { paddingHorizontal: 25, paddingBottom: 40 },
  titleSection: { marginBottom: 25 },
  subtitle: {
    fontSize: 13,
    color: "#7B61FF",
    fontWeight: "800",
    letterSpacing: 1,
  },
  mainTitle: {
    fontSize: 36,
    fontWeight: "900",
    color: "#1E1E1E",
    marginTop: 5,
  },
  totalText: {
    fontSize: 14,
    color: "#A0A0A0",
    marginTop: 8,
    fontWeight: "500",
  },
  section: { marginTop: 25 },
  sectionTitle: {
    marginBottom: 15,
    fontSize: 16,
    fontWeight: "700",
    color: "#2D3436",
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 22,
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  checkIconWrapper: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  taskInfo: { flex: 1 },
  taskTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D3436",
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  taskDesc: { fontSize: 12, color: "#B0B0B0", marginTop: 4, fontWeight: "500" },
  efficiencyCard: {
    marginTop: 40,
    padding: 25,
    borderRadius: 30,
    backgroundColor: "#6C63FF",
    elevation: 8,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  efficiencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  efficiencySmall: {
    color: "#CFCBFF",
    fontSize: 11,
    fontWeight: "bold",
    marginLeft: 8,
    letterSpacing: 0.5,
  },
  efficiencyBig: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 28,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  statBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 15,
    borderRadius: 18,
    width: "48%",
  },
  statTitle: { color: "#E0E0E0", fontSize: 10, fontWeight: "bold" },
  statValue: { color: "#fff", fontWeight: "900", fontSize: 16, marginTop: 5 },
  emptyState: { alignItems: "center", marginTop: 40 },
  emptyText: { color: "#AAA", fontSize: 14, fontStyle: "italic" },
});
