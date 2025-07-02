import { Colors } from "@/constants/Colors";
import { AdminApp_Employee_updateProfile } from "@/graphql/employee/AdminApp_Employee_updateProfile";
import { usePushNotification } from "@/hooks/usePushNotification";
import useUserRole from "@/hooks/useUserRole";
import { useMutation } from "@apollo/client";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import React, { useEffect } from "react";

export default function TabLayout() {
  const [setUserDeviceToken] = useMutation(AdminApp_Employee_updateProfile);
  const { isEmployee } = useUserRole();
  const { expoPushToken } = usePushNotification();

  useEffect(() => {
    if (expoPushToken && isEmployee) {
      setUserDeviceToken({
        variables: {
          payload: {
            deviceToken: expoPushToken,
          },
        },
      });
    }
  }, [expoPushToken, isEmployee, setUserDeviceToken]);

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "",
          headerShown: true,
          headerTitle: "Anasayfa",
          tabBarIcon: ({ color, focused }) => (
            <FontAwesome
              size={28}
              name="home"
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
