import React from "react";
import { FlatList, View, Text, StyleSheet } from "react-native";
import { pertemuan } from "../data/matkul";

export default function PertemuanScreen({ width }) {
  return (
    <View style={{ width, padding: 20 }}>
      <FlatList
        data={pertemuan}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <Text style={styles.header}>Daftar Pertemuan</Text>
        }
        ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
        ListEmptyComponent={<Text>Data kosong</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.matkul}</Text>
            <Text>Pertemuan: {item.pertemuan}</Text>
            <Text>{item.topik}</Text>
            <Text>{item.tanggal}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 20
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    elevation: 4
  },
  nama: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0D47A1"
  }
});