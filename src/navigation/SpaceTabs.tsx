import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { COLORS, TYPOGRAPHY } from "../theme/tokens";
import { useSession } from "../session/SessionContext";
import HomeScreen from "../screens/shared/HomeScreen";
import HubScreen from "../screens/shared/HubScreen";
import AssistantScreen from "../screens/shared/AssistantScreen";
import ProfileScreen from "../screens/shared/ProfileScreen";
import { FeatureView } from "../screens/shared/FeatureScreen";

const Tab = createBottomTabNavigator();

type IconName = keyof typeof Ionicons.glyphMap;
const icon = (name: IconName) => ({ color, size }: { color: string; size: number }) => <Ionicons name={name} size={size} color={color} />;

const MemberHistoryTab = () => <FeatureView featureKey="monHistorique" variant="tab" />;

/**
 * Trois espaces strictement séparés (rapport : 4 acteurs) :
 *  - administration  : Secrétaire Générale (écriture)
 *  - tableau de bord : Président, Trésorier, Commissaire aux comptes (lecture seule)
 *  - espace membre   : Membre
 */
export default function SpaceTabs() {
  const { espace } = useSession();
  const screenOptions = {
    headerShown: false,
    tabBarActiveTintColor: COLORS.primary,
    tabBarInactiveTintColor: COLORS.textLight,
    tabBarLabelStyle: { fontSize: TYPOGRAPHY.label.fontSize, fontWeight: TYPOGRAPHY.label.fontWeight },
    tabBarStyle: { backgroundColor: COLORS.background, borderTopColor: COLORS.border, minHeight: 60 },
  } as const;

  if (espace === "admin") {
    return (
      <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Accueil" component={HomeScreen} options={{ tabBarIcon: icon("home") }} />
        <Tab.Screen name="Gestion" component={HubScreen} options={{ tabBarIcon: icon("grid") }} />
        <Tab.Screen name="Assistant" component={AssistantScreen} options={{ tabBarIcon: icon("chatbubbles") }} />
        <Tab.Screen name="Profil" component={ProfileScreen} options={{ tabBarIcon: icon("person-circle") }} />
      </Tab.Navigator>
    );
  }
  if (espace === "dashboard") {
    return (
      <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="TableauDeBord" component={HomeScreen} options={{ title: "Tableau de bord", tabBarIcon: icon("speedometer") }} />
        <Tab.Screen name="Consultation" component={HubScreen} options={{ tabBarIcon: icon("eye") }} />
        <Tab.Screen name="Assistant" component={AssistantScreen} options={{ tabBarIcon: icon("chatbubbles") }} />
        <Tab.Screen name="Profil" component={ProfileScreen} options={{ tabBarIcon: icon("person-circle") }} />
      </Tab.Navigator>
    );
  }
  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Accueil" component={HomeScreen} options={{ tabBarIcon: icon("home") }} />
      <Tab.Screen name="Historique" component={MemberHistoryTab} options={{ tabBarIcon: icon("time") }} />
      <Tab.Screen name="Assistant" component={AssistantScreen} options={{ tabBarIcon: icon("chatbubbles") }} />
      <Tab.Screen name="Profil" component={ProfileScreen} options={{ tabBarIcon: icon("person-circle") }} />
    </Tab.Navigator>
  );
}
