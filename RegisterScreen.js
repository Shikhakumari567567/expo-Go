import React, { useState } from "react";
import { View, Text, StyleSheet, Alert, ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../redux/slices/authSlice";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

export default function RegisterScreen() {
  const dispatch = useDispatch();
  const loading = useSelector(s => s.auth.loading);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    if (!name.trim() || !email.trim() || !password) return Alert.alert("Missing details", "Complete required fields.");
    try {
      await dispatch(register({ name, email, phone, password })).unwrap();
    } catch (e) { Alert.alert("Registration failed", String(e)); }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Create account</Text>
      <Text style={styles.sub}>Join WebAgency Pro as a customer.</Text>
      <CustomInput label="Full name" value={name} onChangeText={setName} placeholder="Your name" />
      <CustomInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" />
      <CustomInput label="Phone" value={phone} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" />
      <CustomInput label="Password (minimum 8 characters)" value={password} onChangeText={setPassword} placeholder="Create password" secureTextEntry />
      <CustomButton title="Create account" onPress={submit} loading={loading} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, backgroundColor: "#F5F8FF" },
  heading: { fontSize: 28, fontWeight: "800", color: "#111827" },
  sub: { color: "#6B7280", marginVertical: 18 }
});
