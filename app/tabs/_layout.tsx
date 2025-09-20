import { Colors } from "@/constants/Colors";
import { AdminApp_Employee_updateProfile } from "@/graphql/employee/AdminApp_Employee_updateProfile";
import { usePushNotification } from "@/hooks/usePushNotification";
import { useMutation } from "@apollo/client/react";
import Feather from "@expo/vector-icons/Feather";

import AntDesign from "@expo/vector-icons/AntDesign";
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
        name="profile"
        options={{
          headerShown: false,
          headerTitle: "Profil",
          tabBarLabel: ({ color, focused }) => {
            return (
              <Text
                style={{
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
            <AntDesign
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
