import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function CustomInput({ label, value, onChangeText, placeholder, secureTextEntry, multiline = false, keyboardType }) {
  return (
    <View style={styles.wrap}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <TextInput style={[styles.input, multiline && styles.multiline]}
        value={value} onChangeText={onChangeText} placeholder={placeholder}
        secureTextEntry={secureTextEntry} multiline={multiline}
        keyboardType={keyboardType} autoCapitalize="none" />
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: { marginBottom: 6, color: "#374151", fontWeight: "600" },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 10, padding: 13, fontSize: 15 },
  multiline: { minHeight: 110, textAlignVertical: "top" }
});
