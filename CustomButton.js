import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function CustomButton({ title, onPress, loading = false, disabled = false }) {
  return (
    <TouchableOpacity style={[styles.button, (disabled || loading) && styles.disabled]}
      onPress={onPress} disabled={disabled || loading}>
      {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.text}>{title}</Text>}
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  button: { backgroundColor: "#2563EB", padding: 15, borderRadius: 12, alignItems: "center", marginVertical: 8 },
  disabled: { opacity: 0.6 },
  text: { color: "#fff", fontWeight: "700", fontSize: 16 }
});
