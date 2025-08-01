import { useColorScheme } from "@/hooks/useColorScheme";
import { tamaguiConfig } from "@/tamagui.config";
import {
  ApolloClient,
  ApolloLink,
  ApolloProvider,
  createHttpLink,
  from,
  InMemoryCache,
} from "@apollo/client";
import { loadDevMessages, loadErrorMessages } from "@apollo/client/dev";
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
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

  const _DEV_ = process.env.NODE_ENV !== "production";

  if (_DEV_) {
    loadDevMessages();
    loadErrorMessages();
  }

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

  const removeToken = async () => {
    await AsyncStorage.removeItem("token");
  };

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

  const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors) {
      for (const err of graphQLErrors) {
        if (err.extensions?.code === "UNAUTHENTICATED") {
          removeToken();
          redirectToLogin();
        }
      }
    }

    if (
      networkError &&
      "statusCode" in networkError &&
      networkError.statusCode === 401
    ) {
      redirectToLogin();
    }
  });

  const httpLink = createHttpLink({
    uri: process.env.EXPO_PUBLIC_API_URL,
    credentials: "include",
  });

  const authLink = setContext(async (_, { headers }) => {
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

  const logLink = new ApolloLink((operation, forward) => {
    const headers = operation.getContext().headers;

    console.log(`[GraphQL Request] ${operation.operationName}`);
    console.log("Request Headers:", headers);
    console.log("Request Variables:", operation.variables);
    console.log("Query:", operation.query?.loc?.source?.body);

    return forward(operation).map((result) => {
      console.log(`[GraphQL Response] ${operation.operationName}`, result);
      return result;
    });
  });

  const client = new ApolloClient({
    link: from([logLink, authLink, errorLink, httpLink]),
    cache: new InMemoryCache({
      addTypename: false,
      resultCaching: false,
    }),
    connectToDevTools: true,
    defaultOptions: {
      watchQuery: {
        fetchPolicy: "no-cache",
      },
      query: {
        fetchPolicy: "no-cache",
      },
      mutate: {
        fetchPolicy: "no-cache",
      },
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
