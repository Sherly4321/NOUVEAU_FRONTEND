import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "./src/session/SessionContext";
import RootNavigator from "./src/navigation/RootNavigator";
import { useAppFonts } from "./src/theme/fonts";
import { Loader } from "./src/components/ui";

const queryClient = new QueryClient({
  defaultOptions: {
    // Une panne réseau est affichée tout de suite avec « Réessayer » plutôt que masquée par des relances.
    queries: { retry: 0, refetchOnWindowFocus: false },
  },
});

export default function App() {
  const { ready } = useAppFonts();
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {!ready ? (
        <Loader fullScreen label="Ouverture du registre" />
      ) : (
        <QueryClientProvider client={queryClient}>
          <SessionProvider>
            <RootNavigator />
          </SessionProvider>
        </QueryClientProvider>
      )}
    </SafeAreaProvider>
  );
}
