import React from "react";
import { SectionList, View, Text, StyleSheet } from "react-native";
import { jadwalHarian } from "../data/matkul";

export default function JadwalScreen({ width }) {
  return (
    <View style={{ width, padding: 20 }}>
      <SectionList
        sections={jadwalHarian}
        keyExtractor={(item, index) => item.nama + index}
        renderSectionHeader={({ section }) => (
          <Text style={styles.header}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.nama}</Text>
            <Text>Ruangan: {item.ruangan}</Text>
            <Text>Jam: {item.jam}</Text>
            <Text>Kelas: {item.kelas}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#1565C0",
    color: "white",
    padding: 12,
    fontSize: 22,
    fontWeight: "bold",
    borderRadius: 10,
    marginVertical: 10
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 12,
    elevation: 4
  },
  nama: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 5
  }
});