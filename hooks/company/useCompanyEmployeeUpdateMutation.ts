import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_Employee_update = gql`
  mutation AdminApp_Company_Employee_update(
    $id: String!
    $payload: UpdateEmployeeInput!
  ) {
    AdminApp_Company_Employee_update(id: $id, payload: $payload)
  }
`;

export const useCompanyEmployeeUpdateMutation = () => {
  const [updateCompanyEmployee, { data, loading }] = useMutation<any>(
    AdminApp_Company_Employee_update
  );

  return {
    data: data?.AdminApp_Company_Employee_update,
    updateCompanyEmployee,
    loading,
  };
};
