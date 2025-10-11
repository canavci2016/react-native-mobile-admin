import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_Employee_list = gql`
  query AdminApp_Company_Employee_list($pagination: PaginationInput) {
    AdminApp_Company_Employee_list(pagination: $pagination) {
      id
      name
      lastName
      email
      phone
      userName
    }
  }
`;

export const useCompanyEmployeeListLazyQuery = () => {
  const [getCompanyEmployeeList, { data, loading, refetch }] =
    useLazyQuery<any>(AdminApp_Company_Employee_list);

  return {
    data: data?.AdminApp_Company_Employee_list,
    getCompanyEmployeeList,
    loading,
    refetch,
  };
};
