import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function ProjectCard({ project, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{project.title}</Text>
      <Text style={styles.status}>{project.status}</Text>
      <View style={styles.track}><View style={[styles.fill, { width: `${project.progress || 0}%` }]} /></View>
      <Text style={styles.progress}>{project.progress || 0}% complete</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2 },
  title: { fontSize: 16, fontWeight: "700", color: "#111827" },
  status: { color: "#2563EB", marginTop: 6, textTransform: "capitalize" },
  track: { height: 7, backgroundColor: "#E5E7EB", borderRadius: 9, marginTop: 12, overflow: "hidden" },
  fill: { height: 7, backgroundColor: "#2563EB" },
  progress: { color: "#6B7280", marginTop: 6, fontSize: 12 }
});
