import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Employee_User_list = gql`
  query AdminApp_Employee_User_list($pagination: PaginationInput, $q: String) {
    AdminApp_Employee_User_list(pagination: $pagination, q: $q) {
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

export const useEmployeeUserListLazyQuery = () => {
  const [getEmployeeUserList, { data, loading, refetch }] = useLazyQuery<any>(
    AdminApp_Employee_User_list
  );

  return {
    data: data?.AdminApp_Employee_User_list,
    getEmployeeUserList,
    loading,
    refetch,
  };
};
