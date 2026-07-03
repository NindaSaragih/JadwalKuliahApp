import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { mataKuliah } from "../data/matkul";

export default function RingkasanScreen({ width }) {
  return (
    <View style={[styles.container, { width }]}>
      <Text style={styles.title}>Ringkasan Mata Kuliah</Text>

      {mataKuliah.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.nama}>{item.nama}</Text>
          <Text>Kode: {item.kode}</Text>
          <Text>SKS: {item.sks}</Text>
          <Text>Dosen: {item.dosen}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 20
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 4
  },
  nama: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D47A1"
  }
});