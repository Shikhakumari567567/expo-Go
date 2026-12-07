import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function ServiceCard({ service, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{service.name}</Text>
      <Text style={styles.description} numberOfLines={2}>{service.description}</Text>
      <Text style={styles.link}>View details →</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2 },
  title: { color: "#1D4ED8", fontWeight: "700", fontSize: 16 },
  description: { color: "#6B7280", marginTop: 7, lineHeight: 20 },
  link: { color: "#2563EB", marginTop: 10, fontWeight: "600" }
});
