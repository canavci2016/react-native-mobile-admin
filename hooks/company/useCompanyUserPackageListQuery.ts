import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

export const AdminApp_Company_UserPackage_list = gql`
  query AdminApp_Company_UserPackage_list($pagination: PaginationInput) {
    AdminApp_Company_UserPackage_list(pagination: $pagination) {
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
  const { data, loading, refetch } = useQuery<any>(
    AdminApp_Company_UserPackage_list
  );

  return {
    data: data?.AdminApp_Company_UserPackage_list,
    refetch,
    loading,
  };
};
