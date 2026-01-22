import React, { useEffect, useState } from "react"
import { View, Text, TextInput, TouchableOpacity, StyleSheet, } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function Home() {
  // state สำหรับช่องกรอก
  const [text, setText] = useState("")

  // state สำหรับผลไม้ที่บันทึกไว้
  const [fruit, setFruit] = useState("")

  // ทำงานครั้งเดียวตอนเปิดแอพ
  useEffect(() => {
    loadFruit()
  }, [])

  // บันทึกผลไม้
  const saveFruit = async () => {
    if (text.trim() === "") return
    await AsyncStorage.setItem("fruit", text)
    setFruit(text)
    setText("")
  }

  // โหลดผลไม้จากเครื่อง
  const loadFruit = async () => {
    const data = await AsyncStorage.getItem("fruit")
    if (data !== null) {
      setFruit(data)
    }
  }

  // ลบข้อมูล
  const removeFruit = async () => {
    await AsyncStorage.removeItem("fruit")
    setFruit("")
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🍎 Fruit Memo</Text>

        <Text style={styles.result}>
          ผลไม้ที่บันทึกไว้:
          <Text style={styles.highlight}> {fruit || "-"}</Text>
        </Text>

        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="พิมพ์ชื่อผลไม้"
          placeholderTextColor="#9CA3AF"
        />

        <TouchableOpacity style={styles.saveButton} onPress={saveFruit}>
          <Text style={styles.buttonText}>บันทึก</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={removeFruit}>
          <Text style={styles.deleteText}>ลบข้อมูล</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    elevation: 4,
  },

  title: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
    color: "#1F2937",
  },

  result: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    color: "#374151",
  },

  highlight: {
    color: "#4F7CAC",
    fontWeight: "500",
  },

  input: {
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 18,
  },

  saveButton: {
    backgroundColor: "#4F7CAC",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "500",
  },

  deleteButton: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  deleteText: {
    color: "#374151",
    fontSize: 18,
  },
})