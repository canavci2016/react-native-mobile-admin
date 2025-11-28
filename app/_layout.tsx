import { SessionProvider, useSession } from "@/hooks/auth.ctx";
import { useColorScheme } from "@/hooks/useColorScheme";
import { tamaguiConfig } from "@/tamagui.config";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ApolloProvider } from "@apollo/client/react";
import { Ionicons } from "@expo/vector-icons";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { TamaguiProvider } from "@tamagui/core";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { Pressable } from "react-native";

import "react-native-reanimated";
import { PortalProvider } from "tamagui";

SplashScreen.preventAutoHideAsync();

function SplashScreenController() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return null;
}

function graphqlClient(authToken: string | null | undefined) {
  const httpLink = new HttpLink({
    uri: process.env.EXPO_PUBLIC_API_URL,
    credentials: "include",
  });

  const authLink = new SetContextLink(async ({ headers }) => {
    const companySecretKey = process.env.EXPO_PUBLIC_COMPANY_SECRET_KEY;

    return {
      headers: {
        ...headers,
        authorization: authToken ? `Bearer ${authToken}` : "",
        CompanySecretKey: companySecretKey ? companySecretKey : "",
      },
    };
  });

  const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
  });

  return client;
}

export function DefaultLayout() {
  const colorScheme = useColorScheme();
  const { session: authToken, signOut } = useSession();

  const client = graphqlClient(authToken);

  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={colorScheme!}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <PortalProvider shouldAddRootHost>
          <ApolloProvider client={client}>
            <Stack initialRouteName="login">
              <Stack.Protected guard={!!authToken}>
                <Stack.Screen name="index" options={{}} />
                <Stack.Screen
                  name="tabs"
                  options={{
                    headerShown: true,
                    headerTitle: "",
                    headerRight: () => (
                      <Pressable
                        onPress={() => console.log("Icon pressed")}
                        style={{
                          width: 28,
                          height: 28,
                          justifyContent: "center",
                        }}
                      >
                        <Ionicons name="person" size={24} />
                      </Pressable>
                    ),
                  }}
                />
                <Stack.Screen
                  name="user-package/[id]"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="availability"
                  options={{ headerShown: true, headerTitle: "Müsaitlik" }}
                />
                <Stack.Screen
                  name="new-appointment"
                  options={{ headerShown: true, headerTitle: "Yeni Randevu" }}
                />
              </Stack.Protected>

              <Stack.Screen
                name="+not-found"
                options={{ headerShown: false }}
              />

              <Stack.Protected guard={!authToken}>
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen
                  name="forget-password"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="register"
                  options={{ headerShown: false }}
                />
              </Stack.Protected>
            </Stack>
          </ApolloProvider>
        </PortalProvider>
      </ThemeProvider>
    </TamaguiProvider>
  );
}

export default function RootLayout() {
  return (
    <SessionProvider>
      <SplashScreenController />
      <DefaultLayout />
    </SessionProvider>
  );
}
