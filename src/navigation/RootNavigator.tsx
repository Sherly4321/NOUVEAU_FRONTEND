import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSession } from "../session/SessionContext";
import { AppShell } from "../components/layout/AppShell";
import LoginScreen from "../screens/auth/LoginScreen";
import HomeScreen from "../screens/shared/HomeScreen";
import HubScreen from "../screens/shared/HubScreen";
import AssistantScreen from "../screens/shared/AssistantScreen";
import ProfileScreen from "../screens/shared/ProfileScreen";
import FeatureScreen, { FeatureView } from "../screens/shared/FeatureScreen";
import { getFeature } from "./featureRegistry";
import type { AppStackParamList, AuthStackParamList, NavKey } from "./types";

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppStack = createNativeStackNavigator<AppStackParamList>();

/** Enveloppe un écran de premier niveau dans la coque (rail ou barre + menu). */
function shell<P extends object>(Component: React.ComponentType<P>, active: NavKey) {
  const Wrapped = (props: P) => (
    <AppShell active={active}>
      <Component {...props} />
    </AppShell>
  );
  Wrapped.displayName = `Shell(${active})`;
  return Wrapped;
}

const HomeShell = shell(HomeScreen, "Home");
const RegistreShell = shell(HubScreen, "Registre");
const AssistantShell = shell(AssistantScreen, "Assistant");
const ProfilShell = shell(ProfileScreen, "Profil");
const HistoriqueShell = shell(() => <FeatureView featureKey="monHistorique" variant="tab" />, "Historique");

/** Les fiches de fonction restent dans la coque ; l'entrée active dépend de l'espace de la fonction. */
function FeatureShell(props: NativeStackScreenProps<AppStackParamList, "Feature">) {
  const feature = getFeature(props.route.params.key);
  return (
    <AppShell active={feature.section === "membre" ? "Home" : "Registre"}>
      <FeatureScreen {...props} />
    </AppShell>
  );
}

/** Non connecté → connexion ; connecté → une seule pile, sans barre d'onglets. */
export default function RootNavigator() {
  const { user, espace } = useSession();
  return (
    <NavigationContainer documentTitle={{ formatter: () => "Mutuelle — Registre" }}>
      {!user ? (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
          <AuthStack.Screen name="Login" component={LoginScreen} />
        </AuthStack.Navigator>
      ) : (
        <AppStack.Navigator key={espace ?? "none"} screenOptions={{ headerShown: false, animation: "fade" }}>
          <AppStack.Screen name="Home" component={HomeShell} />
          <AppStack.Screen name="Registre" component={RegistreShell} />
          <AppStack.Screen name="Historique" component={HistoriqueShell} />
          <AppStack.Screen name="Assistant" component={AssistantShell} />
          <AppStack.Screen name="Profil" component={ProfilShell} />
          <AppStack.Screen name="Feature" component={FeatureShell} />
        </AppStack.Navigator>
      )}
    </NavigationContainer>
  );
}
