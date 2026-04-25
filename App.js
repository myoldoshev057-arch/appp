import "react-native-gesture-handler";
import "react-native-url-polyfill/auto";
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Mapbox from "@rnmapbox/maps";

import LoginScreen from "./src/screens/LoginScreen";
import MapScreen from "./src/screens/MapScreen";
import RunScreen from "./src/screens/RunScreen";
import SummaryScreen from "./src/screens/SummaryScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import { useSession } from "./src/hooks/useSession";

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN || "");

const Stack = createNativeStackNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#ffffff"
  }
};

export default function App() {
  const { session, loading } = useSession();

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#ffffff",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
        {!session ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Map" options={{ title: "Territory" }}>
              {(props) => <MapScreen {...props} session={session} />}
            </Stack.Screen>
            <Stack.Screen name="Run" options={{ title: "Active Run" }}>
              {(props) => <RunScreen {...props} session={session} />}
            </Stack.Screen>
            <Stack.Screen name="Summary" component={SummaryScreen} options={{ title: "Run Summary" }} />
            <Stack.Screen name="History" component={HistoryScreen} options={{ headerShown: false }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
