import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Employee_updateProfile = gql`
  mutation AdminApp_Employee_updateProfile($payload: UpdateProfileInput!) {
    AdminApp_Employee_updateProfile(payload: $payload)
  }
`;

export const useEmployeeUpdateProfileMutation = () => {
  const [updateEmployeeProfile, { data, loading }] = useMutation<any>(
    AdminApp_Employee_updateProfile
  );

  return {
    data: data?.AdminApp_Employee_updateProfile,
    updateEmployeeProfile,
    loading,
  };
};
