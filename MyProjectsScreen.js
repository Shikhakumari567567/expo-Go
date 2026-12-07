import React, { useEffect } from "react";
import { ScrollView, Text, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { loadProjects } from "../../redux/slices/projectSlice";
import ProjectCard from "../../components/ProjectCard";

export default function MyProjectsScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(s => s.projects);
  useEffect(() => { dispatch(loadProjects()); }, [dispatch]);
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.heading}>My Projects</Text>
      {loading && <Text>Loading...</Text>}
      {!!error && <Text style={styles.error}>{error}</Text>}
      {items.map(p => <ProjectCard key={p._id} project={p} onPress={() => navigation.navigate("ProjectDetails", { project: p })} />)}
      {!loading && !items.length && <Text>No projects found.</Text>}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FF" },
  heading: { fontSize: 25, fontWeight: "800", marginBottom: 20 },
  error: { color: "#DC2626" }
});
