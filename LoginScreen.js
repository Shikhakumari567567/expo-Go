import React, { useState } from "react";
import { View, Text, StyleSheet, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../redux/slices/authSlice";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(s => s.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    if (!email.trim() || !password) return Alert.alert("Missing details", "Enter email and password.");
    try { await dispatch(login({ email, password })).unwrap(); }
    catch (e) { Alert.alert("Login failed", String(e)); }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
      <Text style={styles.brand}>WebAgency Pro</Text>
      <Text style={styles.heading}>Welcome back</Text>
      <Text style={styles.sub}>Sign in to manage your projects.</Text>
      <CustomInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" />
      <CustomInput label="Password" value={password} onChangeText={setPassword} placeholder="Your password" secureTextEntry />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <CustomButton title="Login" onPress={submit} loading={loading} />
      <Text style={styles.link} onPress={() => navigation.navigate("ForgotPassword")}>Forgot password?</Text>
      <Text style={styles.link} onPress={() => navigation.navigate("Register")}>Create an account</Text>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F5F8FF" },
  brand: { color: "#2563EB", fontSize: 22, fontWeight: "800", marginBottom: 28 },
  heading: { fontSize: 28, fontWeight: "800", color: "#111827" },
  sub: { color: "#6B7280", marginVertical: 18 },
  error: { color: "#DC2626", marginBottom: 8 },
  link: { textAlign: "center", color: "#2563EB", marginTop: 16, fontWeight: "600" }
});
