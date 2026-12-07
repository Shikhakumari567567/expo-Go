import React, { useEffect } from "react";
import { ScrollView, Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { loadProjects } from "../../redux/slices/projectSlice";
import { logout } from "../../redux/slices/authSlice";
import ProjectCard from "../../components/ProjectCard";

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const user = useSelector(s => s.auth.user);
  const { items, loading } = useSelector(s => s.projects);

  useEffect(() => { dispatch(loadProjects()); }, [dispatch]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.brand}>WebAgency Pro</Text>
      <Text style={styles.heading}>Hello, {user?.name || "there"}!</Text>
      <Text style={styles.sub}>Manage your digital projects in one place.</Text>
      <TouchableOpacity style={styles.primary} onPress={() => navigation.navigate("CreateProject")}>
        <Text style={styles.primaryText}>+ Request a project</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondary} onPress={() => navigation.navigate("Services")}>
        <Text style={styles.secondaryText}>Explore services</Text>
      </TouchableOpacity>
      <Text style={styles.section}>My Projects</Text>
      {loading ? <Text>Loading projects...</Text> : items.length ? items.map(p =>
        <ProjectCard key={p._id} project={p} onPress={() => navigation.navigate("ProjectDetails", { project: p })} />
      ) : <Text style={styles.sub}>No projects yet. Create your first request.</Text>}
      <TouchableOpacity onPress={() => dispatch(logout())}><Text style={styles.logout}>Log out</Text></TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FF" },
  brand: { color: "#2563EB", fontWeight: "800", fontSize: 20, marginTop: 12 },
  heading: { fontSize: 27, fontWeight: "800", color: "#111827", marginTop: 26 },
  sub: { color: "#6B7280", marginTop: 8, lineHeight: 21 },
  primary: { backgroundColor: "#2563EB", padding: 16, borderRadius: 12, marginTop: 22 },
  primaryText: { color: "#fff", fontWeight: "700", textAlign: "center" },
  secondary: { backgroundColor: "#DBEAFE", padding: 15, borderRadius: 12, marginTop: 10 },
  secondaryText: { color: "#1D4ED8", fontWeight: "700", textAlign: "center" },
  section: { fontSize: 20, fontWeight: "800", marginTop: 28, marginBottom: 14 },
  logout: { color: "#DC2626", marginVertical: 24, fontWeight: "700" }
});
