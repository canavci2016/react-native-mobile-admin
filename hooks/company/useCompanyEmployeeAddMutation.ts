import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_Employee_add = gql`
  mutation AdminApp_Company_Employee_add($payload: EmployeeSignUpInput!) {
    AdminApp_Company_Employee_add(payload: $payload)
  }
`;

export const useCompanyEmployeeAddMutation = () => {
  const [addCompanyEmployee, { data, loading, error }] = useMutation<any>(
    AdminApp_Company_Employee_add
  );

  return {
    data: data?.AdminApp_Company_Employee_add,
    addCompanyEmployee,
    loading,
    error,
  };
};
