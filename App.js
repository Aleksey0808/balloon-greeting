
import { View, Image, StyleSheet, StatusBar, Text } from "react-native";
import React, { useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import GreetingProvider from "./src/context/GreetingProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ListScreen from "./src/screens/ListScreen";
import CongratulationScreen from "./src/screens/CongratulationScreen";
import GreetingsScreen from "./src/screens/GreetingsScreen";
import AddGreetingScreen from "./src/screens/AddGreetingScreen";
import EventsScreen from "./src/screens/EventsScreen";
import AddEventScreen from "./src/screens/AddEventScreen";
import SettingScreen from "./src/screens/SettingScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const greetings = require("./assets/tab/greetings.png");
const events = require("./assets/tab/events.png");
const setting = require("./assets/tab/setting.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let label;
          let iconColor = focused ? '#fff' : '#fff';
          let textColor = focused ? '#fff' : '#ccc'; 
          let backgroundColor = focused ? '#FD0791' : 'transparent';

          if (route.name === "HomeTab") {
            icon = home;
            label = "Home";
          } else if (route.name === "Greetings") {
            icon = greetings;
            label = "Own greetings";
          } else if (route.name === "Events") {
            icon = events;
            label = "Events";
          } else if (route.name === "Setting") {
            icon = setting;
            label = "Settings";
          }

          return (
            <View style={styles.iconWrapper}>
              <View style={[styles.iconBackground, { backgroundColor }]}>
                <Image source={icon} style={[styles.icon, { tintColor: iconColor }]} />
              </View>
              <Text
                style={[styles.tabLabel, { color: textColor }]} 
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {label}
              </Text>
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Greetings" component={GreetingsScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Events" component={EventsScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Setting" component={SettingScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  return (
    <FontProvider>
      <GreetingProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="List" component={ListScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Congratulation" component={CongratulationScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AddGreeting" component={AddGreetingScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AddEvent" component={AddEventScreen} options={{ headerShown: false }} />
          
        </Stack.Navigator>
      </NavigationContainer>
      </GreetingProvider>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#0054B3", 
    position: "absolute",
    height: 90,
  },
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: 70, 
    marginTop: 40,
  },
  iconBackground: {
    borderRadius: 52, 
    padding: 4,
  },
  icon: {
    color: '#fff',
    resizeMode: "contain",
  },
  tabLabel: {
    color: '#fff',
    fontSize: 11,
    marginTop: 4,
    width: 70, 
    textAlign: 'center',
  },
});
