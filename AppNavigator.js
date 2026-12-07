import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { loadUser } from "../redux/slices/authSlice";
import AuthNavigator from "./AuthNavigator";
import HomeScreen from "../screens/home/HomeScreen";
import ServicesScreen from "../screens/services/ServicesScreen";
import ServiceDetailsScreen from "../screens/services/ServiceDetailsScreen";
import MyProjectsScreen from "../screens/projects/MyProjectsScreen";
import ProjectDetailsScreen from "../screens/projects/ProjectDetailsScreen";
import CreateProjectScreen from "../screens/projects/CreateProjectScreen";
import ChatScreen from "../screens/chat/ChatScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: "#2563EB",
      tabBarIcon: ({ color, size }) => {
        const icons = { Home: "home-outline", Services: "grid-outline", Projects: "briefcase-outline", Profile: "person-outline" };
        return <Ionicons name={icons[route.name]} size={size} color={color} />;
      }
    })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} />
      <Tab.Screen name="Projects" component={MyProjectsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const dispatch = useDispatch();
  const user = useSelector(s => s.auth.user);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    dispatch(loadUser()).finally(() => setChecking(false));
  }, [dispatch]);

  if (checking) return <View style={{ flex: 1, justifyContent: "center" }}><ActivityIndicator size="large" color="#2563EB" /></View>;

  return (
    <NavigationContainer>
      {user ? (
        <Stack.Navigator>
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen name="ServiceDetails" component={ServiceDetailsScreen} options={{ title: "Service details" }} />
          <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} options={{ title: "Project details" }} />
          <Stack.Screen name="CreateProject" component={CreateProjectScreen} options={{ title: "New project" }} />
          <Stack.Screen name="Chat" component={ChatScreen} options={{ title: "Project chat" }} />
        </Stack.Navigator>
      ) : <AuthNavigator />}
    </NavigationContainer>
  );
}
