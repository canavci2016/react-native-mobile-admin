import { Colors } from "@/constants/Colors";
import { AdminApp_Employee_updateProfile } from "@/graphql/employee/AdminApp_Employee_updateProfile";
import { usePushNotification } from "@/hooks/usePushNotification";
import { useMutation } from "@apollo/client/react";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import React, { useEffect } from "react";
import { Text } from "tamagui";

export default function TabLayout() {
  const [setUserDeviceToken] = useMutation(AdminApp_Employee_updateProfile);
  const { expoPushToken } = usePushNotification();

  useEffect(() => {
    if (expoPushToken) {
      setUserDeviceToken({
        variables: {
          payload: {
            deviceToken: expoPushToken,
          },
        },
      });
    }
  }, [expoPushToken, setUserDeviceToken]);

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          headerTitle: "Anasayfa",
          tabBarLabel: ({ color, focused }) => {
            return (
              <Text
                style={{
                  fontSize: 12,
                  color: focused
                    ? Colors.tabIcons.primary
                    : Colors.tabIcons.secondary,
                }}
              >
                Randevu
              </Text>
            );
          },
          tabBarIcon: ({ color, focused }) => (
            <Feather
              name="calendar"
              size={24}
              color={
                focused ? Colors.tabIcons.primary : Colors.tabIcons.secondary
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="packages"
        options={{
          headerShown: false,
          headerTitle: "Paketler",
          tabBarLabel: ({ color, focused }) => {
            return (
              <Text
                style={{
                  fontSize: 12,
                  color: focused
                    ? Colors.tabIcons.primary
                    : Colors.tabIcons.secondary,
                }}
              >
                Paketler
              </Text>
            );
          },
          tabBarIcon: ({ color, focused }) => (
            <Feather
              name="package"
              size={24}
              color={
                focused ? Colors.tabIcons.primary : Colors.tabIcons.secondary
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="employees"
        options={{
          headerShown: false,
          headerTitle: "Çalışanlar",
          tabBarLabel: ({ color, focused }) => {
            return (
              <Text
                style={{
                  fontSize: 12,
                  color: focused
                    ? Colors.tabIcons.primary
                    : Colors.tabIcons.secondary,
                }}
              >
                Çalışanlar
              </Text>
            );
          },
          tabBarIcon: ({ color, focused }) => (
            <FontAwesome
              name="building-o"
              size={24}
              color={
                focused ? Colors.tabIcons.primary : Colors.tabIcons.secondary
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          headerShown: false,
          headerTitle: "Kullanıcılar",
          tabBarLabel: ({ color, focused }) => {
            return (
              <Text
                style={{
                  fontSize: 12,
                  color: focused
                    ? Colors.tabIcons.primary
                    : Colors.tabIcons.secondary,
                }}
              >
                Kullanıcılar
              </Text>
            );
          },
          tabBarIcon: ({ color, focused }) => (
            <Feather
              name="user"
              size={24}
              color={
                focused ? Colors.tabIcons.primary : Colors.tabIcons.secondary
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          headerTitle: "Profil",
          tabBarLabel: ({ color, focused }) => {
            return (
              <Text
                style={{
                  fontSize: 12,
                  color: focused
                    ? Colors.tabIcons.primary
                    : Colors.tabIcons.secondary,
                }}
              >
                Profil
              </Text>
            );
          },
          tabBarIcon: ({ color, focused }) => (
            <EvilIcons
              name="user"
              size={24}
              color={
                focused ? Colors.tabIcons.primary : Colors.tabIcons.secondary
              }
            />
          ),
        }}
      />
    </Tabs>
  );
}
