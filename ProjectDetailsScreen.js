import React from "react";
import { ScrollView, Text, StyleSheet } from "react-native";
import CustomButton from "../../components/CustomButton";

export default function ProjectDetailsScreen({ route, navigation }) {
  const { project } = route.params;
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>{project.title}</Text>
      <Text style={styles.status}>Status: {project.status}</Text>
      <Text style={styles.progress}>Progress: {project.progress || 0}%</Text>
      <Text style={styles.label}>Description</Text>
      <Text style={styles.description}>{project.description}</Text>
      <Text style={styles.label}>Deadline</Text>
      <Text>{project.deadline ? new Date(project.deadline).toLocaleDateString() : "Not set"}</Text>
      <CustomButton title="Open project chat" onPress={() => navigation.navigate("Chat", { project })} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FF" },
  title: { fontSize: 25, fontWeight: "800", color: "#111827" },
  status: { color: "#2563EB", marginTop: 12, textTransform: "capitalize" },
  progress: { marginTop: 8, fontWeight: "700" },
  label: { fontWeight: "800", marginTop: 22, marginBottom: 7 },
  description: { color: "#4B5563", lineHeight: 22 }
});
