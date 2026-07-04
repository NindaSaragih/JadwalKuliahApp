import React from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import { pertemuan } from "../data/matkul";

export default function PertemuanScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={pertemuan}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={styles.header}>Daftar Pertemuan</Text>
        }
        ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
        ListEmptyComponent={<Text>Data kosong</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.matkul}</Text>
            <Text style={styles.text}>Pertemuan: {item.pertemuan}</Text>
            <Text style={styles.text}>{item.topik}</Text>
            <Text style={styles.text}>{item.tanggal}</Text>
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: "#1565C0",
  },
  nama: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0D47A1",
    marginBottom: 4,
  },
  text: {
    color: "#333",
    marginBottom: 2,
  },
});