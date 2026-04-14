import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  TrendingUp,
  X,
} from "lucide-react-native";
import React, { useMemo, useState } from "react";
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

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("STEADY PACE");

  // State untuk tanggal yang dipilih (Format: YYYY-MM-DD)
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );

  // Logika untuk men-generate list tanggal (14 hari ke depan)
  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        fullDate: date.toISOString().split("T")[0],
        dayNum: date.getDate().toString(),
        month: date.toLocaleString("default", { month: "short" }),
        year: date.getFullYear(),
      });
    }
    return days;
  }, []);

  const handleSaveTask = async () => {
    if (!title.trim()) {
      Alert.alert("Oops!", "Objective / Judul task wajib diisi ya bro.");
      return;
    }

    const todayStr = new Date().toISOString().split("T")[0];

    const newTask = {
      id: Date.now().toString(),
      title,
      desc: desc || "No description provided.",
      // Jika yang dipilih adalah hari ini, simpan sebagai 'today', jika tidak 'upcoming'
      date: selectedDate === todayStr ? "today" : "upcoming",
      actualDate: selectedDate, // Simpan tanggal aslinya untuk sorting nanti
      priority,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    try {
      const existingData = await AsyncStorage.getItem("@kinetic_tasks");
      let tasksArray = existingData ? JSON.parse(existingData) : [];
      tasksArray.push(newTask);
      await AsyncStorage.setItem("@kinetic_tasks", JSON.stringify(tasksArray));
      router.back();
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan task.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Task</Text>
        <TouchableOpacity onPress={handleSaveTask}>
          <Text style={styles.saveHeader}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>TASK CREATION</Text>
        <Text style={styles.mainTitle}>Define your{"\n"}next move.</Text>

        <Text style={styles.label}>THE OBJECTIVE</Text>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>CONTEXT & DETAILS</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Add any specific requirements..."
          multiline
          value={desc}
          onChangeText={setDesc}
        />

        {/* DYNAMIC TIMELINE UI */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <CalendarIcon size={16} color="#4A5568" />
            </View>
            <Text style={styles.cardTitle}>TIMELINE</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalCalendar}
          >
            {calendarDays.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectedDate(item.fullDate)}
                style={[
                  styles.dayCard,
                  selectedDate === item.fullDate && styles.dayCardActive,
                ]}
              >
                <Text
                  style={[
                    styles.monthLabel,
                    selectedDate === item.fullDate && styles.dayTextActive,
                  ]}
                >
                  {item.month}
                </Text>
                <Text
                  style={[
                    styles.dayText,
                    selectedDate === item.fullDate && styles.dayTextActive,
                  ]}
                >
                  {item.dayNum}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* INTENSITY UI */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: "#FFD1E3" }]}>
              <AlertCircle size={16} color="#D81B60" />
            </View>
            <Text style={styles.cardTitle}>INTENSITY</Text>
          </View>

          {[
            { label: "High Priority", val: "HIGH PRIORITY", icon: null },
            {
              label: "Steady Pace",
              val: "STEADY PACE",
              icon: <TrendingUp size={16} color="#7B61FF" />,
            },
            { label: "Low Focus", val: "LOW FOCUS", icon: null },
          ].map((item) => (
            <TouchableOpacity
              key={item.val}
              style={[
                styles.radioOption,
                priority === item.val && styles.radioActive,
              ]}
              onPress={() => setPriority(item.val)}
            >
              <View
                style={
                  priority === item.val ? styles.activeRadio : styles.emptyRadio
                }
              />
              <Text
                style={[
                  styles.radioText,
                  priority === item.val && styles.radioTextBold,
                ]}
              >
                {item.label}
              </Text>
              {item.icon && (
                <View style={{ marginLeft: "auto" }}>{item.icon}</View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSaveTask}>
          <Text style={styles.saveText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ... (Gunakan style lama kamu, tambahkan item di bawah ini)
  container: { flex: 1, backgroundColor: "#F8F9FD" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  headerTitle: { fontSize: 16, fontWeight: "bold", color: "#1E1E1E" },
  saveHeader: { color: "#7B61FF", fontWeight: "bold", fontSize: 16 },
  content: { padding: 20, paddingBottom: 100 },
  subtitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#7B61FF",
    letterSpacing: 1,
    marginBottom: 5,
  },
  mainTitle: {
    fontSize: 38,
    fontWeight: "800",
    color: "#2D3436",
    lineHeight: 42,
    marginBottom: 30,
  },
  label: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: "#F0F2F5",
    padding: 20,
    borderRadius: 20,
    fontSize: 16,
    marginBottom: 25,
    color: "#333",
  },
  textArea: { height: 120, textAlignVertical: "top" },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  iconBox: { backgroundColor: "#E8EDF5", padding: 8, borderRadius: 10 },
  cardTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#555",
    letterSpacing: 1,
  },
  horizontalCalendar: { flexDirection: "row", paddingBottom: 10 },
  dayCard: {
    width: 60,
    height: 80,
    backgroundColor: "#F8F9FD",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  dayCardActive: { backgroundColor: "#7B61FF" },
  monthLabel: {
    fontSize: 10,
    color: "#888",
    marginBottom: 5,
    textTransform: "uppercase",
  },
  dayText: { fontSize: 18, fontWeight: "bold", color: "#333" },
  dayTextActive: { color: "#FFF" },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 16,
    backgroundColor: "#F8F9FD",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "transparent",
  },
  radioActive: { backgroundColor: "#F2F5FF", borderColor: "#7B61FF" },
  emptyRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#CCC",
    marginRight: 15,
  },
  activeRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#7B61FF",
    marginRight: 15,
    borderWidth: 4,
    borderColor: "#D6E4FF",
  },
  radioText: { fontSize: 15, color: "#444" },
  radioTextBold: { fontWeight: "bold", color: "#333" },
  footer: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "#FFF",
    gap: 15,
    borderTopWidth: 1,
    borderColor: "#F0F0F0",
  },
  cancelBtn: {
    flex: 1,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: "#F8F9FD",
  },
  cancelText: { color: "#555", fontWeight: "bold" },
  saveBtn: {
    flex: 2,
    backgroundColor: "#7B61FF",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 4,
  },
  saveText: { color: "#FFF", fontWeight: "bold", fontSize: 16 },
});
