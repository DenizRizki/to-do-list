import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ArchiveScreen() {
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    loadCompletedTasks();
  }, []);

  const loadCompletedTasks = async () => {
    try {
      const data = await AsyncStorage.getItem("@kinetic_tasks");
      if (data) {
        const allTasks = JSON.parse(data);
        const filtered = allTasks.filter((task) => task.completed === true);
        setCompletedTasks(filtered);
      }
    } catch (e) {
      console.error("Gagal memuat history", e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* HEADER */}
        <Text style={styles.subtitle}>TASK HISTORY</Text>
        <Text style={styles.mainTitle}>Completed</Text>

        {/* TOTAL */}
        <Text style={styles.totalText}>
          {completedTasks.length} Tasks Finished
        </Text>

        {/* ===== TODAY (UI ONLY) ===== */}
        <Text style={styles.sectionTitle}>Today</Text>

        <View style={styles.taskCard}>
          <View style={styles.checkbox} />
          <View>
            <Text style={styles.taskTitle}>Quarterly Financial Review</Text>
            <Text style={styles.taskDesc}>DEEP WORK • 2H 15M</Text>
          </View>
        </View>

        <View style={styles.taskCard}>
          <View style={styles.checkbox} />
          <View>
            <Text style={styles.taskTitle}>Draft Pitch Deck for VCs</Text>
            <Text style={styles.taskDesc}>STRATEGIC • 45M</Text>
          </View>
        </View>

        {/* ===== YESTERDAY (UI ONLY) ===== */}
        <Text style={styles.sectionTitle}>Yesterday</Text>

        <View style={styles.taskCard}>
          <View style={styles.checkbox} />
          <View>
            <Text style={styles.taskTitle}>System Architecture Design</Text>
            <Text style={styles.badge}>HIGH PRIORITY</Text>
          </View>
        </View>

        <View style={styles.taskCard}>
          <View style={styles.checkbox} />
          <View>
            <Text style={styles.taskTitle}>Weekly Sync with Product Team</Text>
            <Text style={styles.taskDesc}>MEETING • 1H</Text>
          </View>
        </View>

        {/* ===== COMPLETED DYNAMIC ===== */}
        <Text style={styles.sectionTitle}>All Completed</Text>

        {completedTasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <View style={styles.checkbox} />
            <View>
              <Text style={styles.taskTitle}>{task.title}</Text>
            </View>
          </View>
        ))}

        {/* ===== EFFICIENCY CARD (UI ONLY) ===== */}
        <View style={styles.efficiencyCard}>
          <Text style={styles.efficiencySmall}>EFFICIENCY REPORT</Text>
          <Text style={styles.efficiencyBig}>
            You're 15% more productive than last week.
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
  container: {
    flex: 1,
    backgroundColor: "#F7F8FB",
  },
  content: {
    padding: 20,
  },

  subtitle: {
    fontSize: 12,
    color: "#7B61FF",
    fontWeight: "bold",
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "bold",
  },
  totalText: {
    color: "#999",
    marginBottom: 20,
  },

  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontWeight: "600",
    color: "#888",
  },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 2,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#7B61FF",
    marginRight: 12,
  },

  taskTitle: {
    fontWeight: "600",
  },

  taskDesc: {
    fontSize: 12,
    color: "#999",
  },

  badge: {
    fontSize: 10,
    color: "#FF4D4D",
    marginTop: 4,
  },

  efficiencyCard: {
    marginTop: 30,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#6C63FF",
  },

  efficiencySmall: {
    color: "#CFCBFF",
    fontSize: 10,
  },

  efficiencyBig: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  statBox: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10,
    borderRadius: 10,
    width: "48%",
  },

  statTitle: {
    color: "#ddd",
    fontSize: 10,
  },

  statValue: {
    color: "#fff",
    fontWeight: "bold",
    marginTop: 5,
  },
});
