import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  TrendingUp,
  X,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NewTaskScreen() {
  const params = useLocalSearchParams();
  const isEditing = params.isEditing === "true";
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Steady Pace");
  const [selectedDate, setSelectedDate] = useState("24"); // Dummy selected date

  useEffect(() => {
    if (isEditing) {
      setTitle((params.title as string) || "");
      setDesc((params.desc as string) || "");
      setPriority((params.priority as string) || "Steady Pace");
    }
  }, [isEditing]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert("Waduh", "Isi dulu dong apa yang mau dikerjain bro!");
      return;
    }

    try {
      const existingData = await AsyncStorage.getItem("@kinetic_tasks");
      let tasks = existingData ? JSON.parse(existingData) : [];

      if (isEditing) {
        // Update Task yang sudah ada
        tasks = tasks.map((t: any) =>
          String(t.id) === String(params.id)
            ? { ...t, title, desc, priority }
            : t,
        );
      } else {
        const newTask = {
          id: Date.now().toString(),
          title,
          desc,
          priority,
          date: "today",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          completed: false,
        };
        tasks.push(newTask);
      }

      await AsyncStorage.setItem("@kinetic_tasks", JSON.stringify(tasks));
      router.replace("/");
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan tugas");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEditing ? "Edit Task" : "New Task"}
        </Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveHeaderBtn}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.labelSmall}>TASK CREATION</Text>
        <Text style={styles.mainTitle}>Define your{"\n"}next move.</Text>

        <Text style={styles.inputLabel}>THE OBJECTIVE</Text>
        <TextInput
          style={styles.inputBox}
          placeholder="What needs to be done?"
          placeholderTextColor="#AAA"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.inputLabel}>CONTEXT & DETAILS</Text>
        <TextInput
          style={[styles.inputBox, styles.textArea]}
          placeholder="Add any specific requirements or links..."
          placeholderTextColor="#AAA"
          multiline
          numberOfLines={4}
          value={desc}
          onChangeText={setDesc}
        />

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconBoxBlue}>
              <CalendarIcon size={18} color="#0052CC" />
            </View>
            <Text style={styles.sectionTitle}>TIMELINE</Text>
          </View>

          <View style={styles.calendarRow}>
            <ChevronLeft size={16} color="#AAA" />
            <Text style={styles.monthText}>October 2023</Text>
            <ChevronRight size={16} color="#AAA" />
          </View>

          <View style={styles.daysContainer}>
            {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
              <View key={i} style={styles.dayCol}>
                <Text style={styles.dayLabel}>{day}</Text>
                <TouchableOpacity
                  style={[
                    styles.dateCircle,
                    i === 1 && styles.dateCircleActive,
                  ]}
                >
                  <Text
                    style={[styles.dateText, i === 1 && styles.dateTextActive]}
                  >
                    {23 + i}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconBoxPink}>
              <AlertCircle size={18} color="#D81B60" />
            </View>
            <Text style={styles.sectionTitle}>INTENSITY</Text>
          </View>

          <PriorityOption
            label="High Priority"
            active={priority === "High Priority"}
            onPress={() => setPriority("High Priority")}
          />
          <PriorityOption
            label="Steady Pace"
            active={priority === "Steady Pace"}
            showIcon
            onPress={() => setPriority("Steady Pace")}
          />
          <PriorityOption
            label="Low Focus"
            active={priority === "Low Focus"}
            onPress={() => setPriority("Low Focus")}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function PriorityOption({ label, active, showIcon, onPress }: any) {
  return (
    <TouchableOpacity
      style={[styles.priorityCard, active && styles.priorityCardActive]}
      onPress={onPress}
    >
      <View style={styles.radioRow}>
        {active ? (
          <CheckCircle2 size={20} color="#7B61FF" />
        ) : (
          <Circle size={20} color="#CCC" />
        )}
        <Text
          style={[styles.priorityLabel, active && styles.priorityLabelActive]}
        >
          {label}
        </Text>
      </View>
      {showIcon && active && <TrendingUp size={18} color="#7B61FF" />}
    </TouchableOpacity>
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
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#333" },
  saveHeaderBtn: { color: "#7B61FF", fontWeight: "700", fontSize: 16 },

  content: { paddingHorizontal: 25, paddingBottom: 100 },
  labelSmall: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#7B61FF",
    letterSpacing: 1,
    marginBottom: 5,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2D3436",
    lineHeight: 38,
    marginBottom: 30,
  },

  inputLabel: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#888",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputBox: {
    backgroundColor: "#F1F3F5",
    borderRadius: 15,
    padding: 18,
    fontSize: 16,
    color: "#333",
    marginBottom: 25,
  },
  textArea: { height: 120, textAlignVertical: "top" },

  sectionCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  iconBoxBlue: { padding: 8, backgroundColor: "#E6F0FF", borderRadius: 10 },
  iconBoxPink: { padding: 8, backgroundColor: "#FFEBF2", borderRadius: 10 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#555",
    letterSpacing: 1,
  },

  calendarRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    marginBottom: 15,
  },
  monthText: { fontSize: 13, fontWeight: "700", color: "#333" },
  daysContainer: { flexDirection: "row", justifyContent: "space-between" },
  dayCol: { alignItems: "center", gap: 8 },
  dayLabel: { fontSize: 10, color: "#AAA", fontWeight: "700" },
  dateCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  dateCircleActive: { backgroundColor: "#5D5FEF" },
  dateText: { fontSize: 12, fontWeight: "700", color: "#333" },
  dateTextActive: { color: "#FFF" },

  priorityCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F1F3F5",
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
  },
  priorityCardActive: {
    backgroundColor: "#F0EFFF",
    borderWidth: 1,
    borderColor: "#7B61FF",
  },
  radioRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  priorityLabel: { fontSize: 14, fontWeight: "600", color: "#888" },
  priorityLabelActive: { color: "#333" },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 20,
    paddingBottom: 30,
    backgroundColor: "#F8F9FD",
    gap: 15,
  },
  cancelBtn: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
    backgroundColor: "#FFF",
  },
  cancelBtnText: { fontWeight: "700", color: "#888" },
  saveBtn: {
    flex: 2,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#7B61FF",
    justifyContent: "center",
    alignItems: "center",
  },
  saveBtnText: { fontWeight: "bold", color: "#FFF", fontSize: 16 },
});
