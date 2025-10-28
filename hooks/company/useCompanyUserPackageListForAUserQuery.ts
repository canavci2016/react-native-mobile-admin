import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_listForAUser = gql`
  query AdminApp_Company_UserPackage_listForAUser(
    $pagination: PaginationInput
    $userId: String!
  ) {
    AdminApp_Company_UserPackage_listForAUser(
      pagination: $pagination
      userId: $userId
    ) {
      companyUserPackage {
        expiresInNumber
        expiresInType
        id
        isActive
        name
        quota
      }
      companyUserPackageId
      id
      endDate
      numberOfUsage
      startDate
      userId
      valid
      quota
    }
  }
`;

export const useCompanyUserPackageListForAUserQuery = () => {
  const [getCompanyUserPackageListForAUser, { data, loading, refetch, error }] =
    useLazyQuery<any>(AdminApp_Company_UserPackage_listForAUser);

  return {
    getCompanyUserPackageListForAUser,
    data: data?.AdminApp_Company_UserPackage_listForAUser,
    refetch,
    loading,
    error,
  };
};
