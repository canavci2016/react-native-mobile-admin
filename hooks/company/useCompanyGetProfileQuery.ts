import { gql, useLazyQuery } from "@apollo/client";

export const AdminApp_Company_getProfile = gql`
  query AdminApp_Company_getProfile {
    AdminApp_Company_getProfile {
      id
      enableUserPackageSystem
      name
      userName
    }
  }
`;

export const useCompanyGetProfileQuery = () => {
  const [getCompanyProfile, { data, loading }] = useLazyQuery(
    AdminApp_Company_getProfile
  );

  return {
    data: data?.AdminApp_Company_getProfile,
    getCompanyProfile,
    loading,
  };
};
