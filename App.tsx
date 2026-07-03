import React from "react";
import {
  ScrollView,
  SafeAreaView,
  StyleSheet,
  Dimensions,
} from "react-native";

import RingkasanScreen from "./screens/RingkasanScreen.js";
import PertemuanScreen from "./screens/PertemuanScreen.js";
import JadwalScreen from "./screens/JadwalScreen.js";

const { width } = Dimensions.get("window");

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        horizontal={true}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
      >
        <RingkasanScreen width={width} />
        <PertemuanScreen width={width} />
        <JadwalScreen width={width} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF",
  },
});