import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Employee_User_list = gql`
  query AdminApp_Employee_User_list($pagination: PaginationInput,$q: String) {
    AdminApp_Employee_User_list(pagination:$pagination,q:$q) {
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

export const useEmployeeUserListQuery = (
) => {
  const [getEmployeeUserList, { data, refetch, loading }] =
    useLazyQuery<any>(AdminApp_Employee_User_list);

  return {
    data: data?.AdminApp_Employee_User_list,
    getEmployeeUserList,
    refetch,
    loading,
  };
};
