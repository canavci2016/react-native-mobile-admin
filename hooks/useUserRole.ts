import { USER_ROLES } from "@/constants/enums";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export default function useUserRole() {
  const [userRole, setUserRole] = useState<USER_ROLES | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Yükleme durumu eklendi
  const [error, setError] = useState<Error | null>(null); // Hata durumu eklendi

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const role = (await AsyncStorage.getItem("role")) as USER_ROLES;
        setUserRole(role);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRole();
  }, []);

  return {
    userRole: userRole,
    isCompany: userRole === USER_ROLES.COMPANY,
    isEmployee: userRole === USER_ROLES.EMPLOYEE,
    isLoading,
    error,
  };
}
