import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Employee_getProfile = gql`
  query AdminApp_Employee_getProfile {
    AdminApp_Employee_getProfile {
      id
      name
      lastName
      email
      phone
      userName
      lengthOfOperationInMinute
      deviceToken
    }
  }
`;

export const useEmployeeGetProfileQuery = () => {
  const [getEmployeeProfile, { data, loading }] = useLazyQuery<any>(
    AdminApp_Employee_getProfile
  );

  return {
    data: data?.AdminApp_Employee_getProfile,
    getEmployeeProfile,
    loading,
  };
};
