import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Employee_Employee_list = gql`
  query AdminApp_Employee_Employee_list($pagination: PaginationInput) {
    AdminApp_Employee_Employee_list(pagination: $pagination) {
      id
      name
      lastName
      email
      phone
      userName
    }
  }
`;

export const useEmployeeEmployeeListLazyQuery = () => {
  const [getEmployeeList, { data, loading, refetch }] = useLazyQuery<any>(
    AdminApp_Employee_Employee_list
  );

  return {
    data: data?.AdminApp_Employee_Employee_list,
    getEmployeeList,
    loading,
    refetch,
  };
};
