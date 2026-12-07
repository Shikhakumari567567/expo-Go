import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = React.useState("");
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Reset password</Text>
      <Text style={styles.sub}>Password reset email integration will be added with a verified email provider.</Text>
      <CustomInput label="Email address" value={email} onChangeText={setEmail} placeholder="you@example.com" />
      <CustomButton title="Request reset" onPress={() => Alert.alert("Not configured", "Connect a secure email reset service before using this feature.")} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F5F8FF" },
  heading: { fontSize: 26, fontWeight: "800" },
  sub: { color: "#6B7280", marginVertical: 16, lineHeight: 21 }
});
