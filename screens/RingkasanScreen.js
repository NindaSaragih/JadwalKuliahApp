import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { mataKuliah } from "../data/matkul";

export default function RingkasanScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Ringkasan Mata Kuliah</Text>

      {mataKuliah.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.nama}>{item.nama}</Text>
          <Text style={styles.text}>Kode: {item.kode || "-"}</Text>
          <Text style={styles.text}>SKS: {item.sks}</Text>
          <Text style={styles.text}>Kelas: {item.kelas}</Text>
          <Text style={styles.text}>Dosen: {item.dosen}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: "#1565C0",
  },
  nama: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 6,
  },
  text: {
    color: "#333",
    marginBottom: 2,
  },
});