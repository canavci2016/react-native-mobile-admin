import { USER_ROLES } from "@/constants/enums";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLayoutEffect, useState } from "react";

export default function useUserRole() {
  const [userRole, setUserRole] = useState<USER_ROLES | null | string>(null);

  useLayoutEffect(() => {
    getRole();
  }, []);

  const getRole = async () => {
    const role = await AsyncStorage.getItem("token");
    setUserRole(role);
  };

  return {
    userRole: userRole,
    isCompany: userRole === USER_ROLES.COMPANY,
    isEmployee: userRole === USER_ROLES.EMPLOYEE,
  };
}
