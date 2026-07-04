import React, { useState } from "react";
import {
  View,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
} from "react-native";

import RingkasanScreen from "./screens/RingkasanScreen.js";
import PertemuanScreen from "./screens/PertemuanScreen.js";
import JadwalScreen from "./screens/JadwalScreen.js";

const TABS = [
  { key: "ringkasan", label: "Ringkasan" },
  { key: "pertemuan", label: "Pertemuan" },
  { key: "jadwal", label: "Jadwal" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("ringkasan");

  const renderScreen = () => {
    switch (activeTab) {
      case "ringkasan":
        return <RingkasanScreen />;
      case "pertemuan":
        return <PertemuanScreen />;
      case "jadwal":
        return <JadwalScreen />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D47A1" />

      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.85}
            >
              <Text
                style={[styles.tabText, isActive && styles.tabTextActive]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.content}>{renderScreen()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF4FF",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#0D47A1",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 15,
    alignItems: "center",
    backgroundColor: "#1565C0",
  },
  tabButtonActive: {
    backgroundColor: "#FFFFFF",
  },
  tabText: {
    color: "#EAF4FF",
    fontWeight: "600",
    fontSize: 14,
  },
  tabTextActive: {
    color: "#0D47A1",
    fontWeight: "bold",
  },
  content: {
    flex: 1,
  },
});