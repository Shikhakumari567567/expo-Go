import React from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../../components/CustomButton";

export default function ServiceDetailsScreen({ route, navigation }) {
  const { service } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{service.name}</Text>
      <Text style={styles.category}>{service.category}</Text>
      <Text style={styles.description}>{service.description}</Text>
      <CustomButton title="Request this service" onPress={() => navigation.navigate("CreateProject", { service })} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 22, backgroundColor: "#F5F8FF" },
  title: { fontSize: 26, fontWeight: "800", color: "#111827", marginTop: 20 },
  category: { color: "#2563EB", marginTop: 8 },
  description: { color: "#4B5563", fontSize: 16, lineHeight: 24, marginVertical: 24 }
});