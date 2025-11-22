import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

export const AdminApp_UserPackage_list = gql`
  query AdminApp_UserPackage_list($pagination: PaginationInput) {
    AdminApp_UserPackage_list(pagination: $pagination) {
      expiresInNumber
      expiresInType
      id
      isActive
      name
      quota
    }
  }
`;

export const useCompanyUserPackageListQuery = () => {
  const { data, loading, refetch, error } = useQuery<any>(
    AdminApp_UserPackage_list
  );

  return {
    data: data?.AdminApp_Company_UserPackage_list,
    refetch,
    loading,
    error
  };
};
