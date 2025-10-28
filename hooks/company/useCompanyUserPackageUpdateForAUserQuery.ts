import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_updateForAUser = gql`
  query AdminApp_Company_UserPackage_updateForAUser(
    $packageId: String!
    $payload: CompanyUpdateUserPackageCommonTableInput!
    $user: String!
  ) {
    AdminApp_Company_UserPackage_updateForAUser(
      packageId: $packageId
      payload: $payload
      user: $user
    )
  }
`;

export const useCompanyUserPackageUpdateForAUserQuery = () => {
  const [updateCompanyUserPackageUpdateForAUser, { data, loading, error }] =
    useLazyQuery(AdminApp_Company_UserPackage_updateForAUser);

  return {
    updateCompanyUserPackageUpdateForAUser,
    data,
    loading,
    error,
  };
};
