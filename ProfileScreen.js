import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/slices/authSlice";

export default function ProfileScreen() {
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.text}>{user?.email}</Text>
      <Text style={styles.text}>Role: {user?.role}</Text>
      <TouchableOpacity style={styles.button} onPress={() => dispatch(logout())}>
        <Text style={styles.buttonText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#F5F8FF" },
  title: { fontSize: 25, fontWeight: "800", marginBottom: 25 },
  name: { fontSize: 20, fontWeight: "700" },
  text: { color: "#6B7280", marginTop: 8 },
  button: { marginTop: 30, padding: 15, backgroundColor: "#DC2626", borderRadius: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "700" }
});
