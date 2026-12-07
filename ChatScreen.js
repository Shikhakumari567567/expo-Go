import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import api from "../../services/api";

export default function ChatScreen({ route }) {
  const { project } = route.params;
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");

  const refresh = async () => {
    try {
      const { data } = await api.get(`/messages/${project._id}`);
      setMessages(data.messages);
    } catch (e) { Alert.alert("Chat error", e.response?.data?.message || e.message); }
  };
  useEffect(() => { refresh(); }, [project._id]);

  const send = async () => {
    if (!draft.trim()) return;
    try {
      const { data } = await api.post("/messages", { projectId: project._id, message: draft.trim() });
      setMessages(prev => [...prev, data.message]);
      setDraft("");
    } catch (e) { Alert.alert("Send failed", e.response?.data?.message || e.message); }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{project.title}</Text>
      <FlatList data={messages} keyExtractor={item => item._id}
        renderItem={({ item }) => <View style={styles.bubble}><Text style={styles.sender}>{item.sender?.name || "User"}</Text><Text>{item.message}</Text></View>} />
      <View style={styles.row}>
        <TextInput value={draft} onChangeText={setDraft} placeholder="Write a message..." style={styles.input} />
        <TouchableOpacity onPress={send} style={styles.send}><Text style={{ color: "#fff", fontWeight: "700" }}>Send</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FF", padding: 14 },
  title: { fontSize: 18, fontWeight: "800", marginBottom: 12 },
  bubble: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginBottom: 8 },
  sender: { color: "#2563EB", fontWeight: "700", marginBottom: 4 },
  row: { flexDirection: "row", gap: 8, paddingVertical: 8 },
  input: { flex: 1, backgroundColor: "#fff", borderRadius: 10, paddingHorizontal: 12 },
  send: { backgroundColor: "#2563EB", padding: 14, borderRadius: 10 }
});
