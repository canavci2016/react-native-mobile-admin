import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_User_list = gql`
  query AdminApp_Company_User_list($pagination: PaginationInput,$q: String) {
    AdminApp_Company_User_list(pagination:$pagination,q:$q) {
      activePackageId
      email
      id
      lastName
      name
      phone
      userName
    }
  }
`;

export const useCompanyUserListQuery = (
) => {
  const [getCompanyUserList, { data, refetch, loading }] =
    useLazyQuery<any>(AdminApp_Company_User_list);

  return {
    data: data?.AdminApp_Company_User_list,
    getCompanyUserList,
    refetch,
    loading,
  };
};
