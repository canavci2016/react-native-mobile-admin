import { useColorScheme } from "@/hooks/useColorScheme";
import { tamaguiConfig } from "@/tamagui.config";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ApolloProvider } from "@apollo/client/react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { TamaguiProvider } from "@tamagui/core";
import { SplashScreen, Stack, usePathname, useRouter } from "expo-router";
import { useEffect } from "react";

import "react-native-reanimated";
import { PortalProvider } from "tamagui";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const pathName = usePathname();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("token");

      if (!token) {
        redirectToLogin();
      } else {
        redirectToHome();
      }
    };

    checkAuth();
  }, []);

  const redirectToLogin = () => {
    if (pathName != "/login") {
      router.replace("/login");
    }
  };

  const redirectToHome = () => {
    if (pathName == "/login") {
      router.replace("/");
    }
  };

  const httpLink = new HttpLink({
    uri: process.env.EXPO_PUBLIC_API_URL,
    credentials: "include",
  });

  const authLink = new SetContextLink(async ({ headers }) => {
    const token = await AsyncStorage.getItem("token");

    const companySecretKey = process.env.EXPO_PUBLIC_COMPANY_SECRET_KEY;

    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : "",
        CompanySecretKey: companySecretKey ? companySecretKey : "",
      },
    };
  });

  const cache = new InMemoryCache();

  const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache,
    devtools: {
      enabled: true,
    },
  });

  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={colorScheme!}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <PortalProvider shouldAddRootHost>
          <ApolloProvider client={client}>
            <Stack initialRouteName="tabs">
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="tabs" options={{ headerShown: false }} />
              <Stack.Screen name="login" options={{ headerShown: false }} />
              <Stack.Screen name="forget-password" options={{ headerShown: false }} />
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
              <Stack.Screen
                name="+not-found"
                options={{ headerShown: false }}
              />
            </Stack>
          </ApolloProvider>
        </PortalProvider>
      </ThemeProvider>
    </TamaguiProvider>
  );
}
