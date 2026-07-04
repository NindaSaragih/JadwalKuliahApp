import React from "react";
import { SectionList, View, Text, StyleSheet } from "react-native";
import { jadwalHarian } from "../data/matkul";

export default function JadwalScreen() {
  return (
    <View style={styles.container}>
      <SectionList
        sections={jadwalHarian}
        keyExtractor={(item, index) => item.nama + index}
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section }) => (
          <Text style={styles.header}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.nama}</Text>
            <Text style={styles.text}>Ruangan: {item.ruangan}</Text>
            <Text style={styles.text}>Jam: {item.jam}</Text>
            <Text style={styles.text}>Kelas: {item.kelas}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF",
    padding: 20,
  },
  listContent: {
    paddingBottom: 40,
  },
  header: {
    backgroundColor: "#1565C0",
    color: "white",
    padding: 12,
    fontSize: 20,
    fontWeight: "bold",
    borderRadius: 10,
    marginVertical: 10,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: "#1565C0",
  },
  nama: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 5,
  },
  text: {
    color: "#333",
  },
});