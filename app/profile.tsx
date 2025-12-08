import useUserRole from "@/hooks/useUserRole";
import React from "react";
import CompanyProfileScreen from "./profile/company";
import EmployeeProfileScreen from "./profile/employee";

export default function ProfileScreen() {
  const { isCompany, isLoading } = useUserRole();
  return isLoading ? null : isCompany ? (
    <CompanyProfileScreen />
  ) : (
    <EmployeeProfileScreen />
  );
}
