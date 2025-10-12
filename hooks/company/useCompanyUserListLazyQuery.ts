import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_User_list = gql`
  query AdminApp_Company_User_list($pagination: PaginationInput, $q: String) {
    AdminApp_Company_User_list(pagination: $pagination, q: $q) {
      id
      name
      lastName
      email
      phone
      userName
      activePackageId
    }
  }
`;

export const useCompanyUserListLazyQuery = () => {
  const [getCompanyUserList, { data, loading, refetch }] = useLazyQuery<any>(
    AdminApp_Company_User_list
  );

  return {
    data: data?.AdminApp_Company_User_list,
    getCompanyUserList,
    loading,
    refetch,
  };
};
