import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSession } from "../session/SessionContext";
import LoginScreen from "../screens/auth/LoginScreen";
import FeatureScreen from "../screens/shared/FeatureScreen";
import SpaceTabs from "./SpaceTabs";
import type { AppStackParamList, AuthStackParamList } from "./types";

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

/** Non connecté → connexion ; connecté → onglets de son espace + écrans de fonctions empilés. */
export default function RootNavigator() {
  const { user, espace } = useSession();
  return (
    <NavigationContainer documentTitle={{ formatter: () => "Mutuelle" }}>
      {!user ? (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
          <AuthStack.Screen name="Login" component={LoginScreen} />
        </AuthStack.Navigator>
      ) : (
        // La clé force une navigation neuve quand l'espace change (changement de compte).
        <AppStack.Navigator key={espace ?? "none"} screenOptions={{ headerShown: false }}>
          <AppStack.Screen name="Tabs" component={SpaceTabs} />
          <AppStack.Screen name="Feature" component={FeatureScreen} />
        </AppStack.Navigator>
      )}
    </NavigationContainer>
  );
}
