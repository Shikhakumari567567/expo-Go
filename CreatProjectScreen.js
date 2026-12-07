import React, { useState } from "react";
import { ScrollView, Text, StyleSheet, Alert } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { createProjectRequest } from "../../services/projectService";

export default function CreateProjectScreen({ route, navigation }) {
  const selectedService = route.params?.service;
  const [title, setTitle] = useState(selectedService?.name || "");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!title.trim() || !description.trim()) return Alert.alert("Required", "Enter project title and description.");
    setLoading(true);
    try {
      await createProjectRequest({ title, description, service: selectedService?._id, budget: budget || undefined });
      Alert.alert("Success", "Your project request has been submitted.");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Request failed", e.response?.data?.message || e.message);
    } finally { setLoading(false); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.heading}>Request a Project</Text>
      <CustomInput label="Project title" value={title} onChangeText={setTitle} placeholder="e.g. Business website" />
      <CustomInput label="Requirements" value={description} onChangeText={setDescription} placeholder="Describe what you need..." multiline />
      <CustomInput label="Budget (optional, INR)" value={budget} onChangeText={setBudget} placeholder="e.g. 15000" keyboardType="numeric" />
      <CustomButton title="Submit request" onPress={submit} loading={loading} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FF" },
  heading: { fontSize: 25, fontWeight: "800", marginVertical: 18 }
});
