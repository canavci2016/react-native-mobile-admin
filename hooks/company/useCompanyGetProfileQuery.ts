import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_getProfile = gql`
  query AdminApp_Company_getProfile {
    AdminApp_Company_getProfile {
      id
      enableUserPackageSystem
      name
      userName
      email
    }
  }
`;

export const useCompanyGetProfileQuery = () => {
  const [getCompanyProfile, { data, loading }] = useLazyQuery<any>(
    AdminApp_Company_getProfile
  );

  return {
    data: data?.AdminApp_Company_getProfile,
    getCompanyProfile,
    loading,
  };
};
