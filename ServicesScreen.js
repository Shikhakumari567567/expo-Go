import React, { useEffect, useState } from "react";
import { ScrollView, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { fetchServices } from "../../services/projectService";
import ServiceCard from "../../components/ServiceCard";

export default function ServicesScreen({ navigation }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchServices().then(setServices).catch(e => Alert.alert("Error", e.message)).finally(() => setLoading(false));
  }, []);
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.heading}>Our Services</Text>
      {loading ? <ActivityIndicator /> : services.length
        ? services.map(s => <ServiceCard key={s._id} service={s} onPress={() => navigation.navigate("ServiceDetails", { service: s })} />)
        : <Text style={styles.empty}>No services published yet.</Text>}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FF" },
  heading: { fontSize: 26, fontWeight: "800", marginVertical: 20, color: "#111827" },
  empty: { color: "#6B7280" }
});
