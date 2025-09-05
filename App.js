
import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { navigationRef, replace } from './src/navigationRef';
import { FontProvider } from "./src/context/FontContext";
import { GameProvider } from "./src/context/GameContext";
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import AboutScreen from "./src/screens/AboutScreen";
import HomeScreen from "./src/screens/HomeScreen";
import DifficultyScreens from "./src/screens/DifficultyScreens";
import GameScreen from "./src/screens/GameScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();

export default function App() {

  useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);


  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
  <FontProvider>  
    <GameProvider>
    <SoundProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="About" component={AboutScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />  
          <Stack.Screen name="Difficulty" component={DifficultyScreens} options={{ headerShown: false }} />  
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />  
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} /> 
        </Stack.Navigator>
      </NavigationContainer>
      </SoundProvider>
      </GameProvider>
      </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#525252", 
    position: "absolute",
    height: 70,
    marginHorizontal: 10,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 10,
  },
  iconWrapper: {
    marginTop: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
});
