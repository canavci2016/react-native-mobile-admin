import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const AdminApp_Company_Employee_delete = gql`
  mutation AdminApp_Company_Employee_delete($id: String!) {
    AdminApp_Company_Employee_delete(id: $id)
  }
`;

export const useCompanyEmployeeDeleteMutation = () => {
  const [deleteCompanyEmployee, { data, loading }] = useMutation<any>(
    AdminApp_Company_Employee_delete
  );

  return {
    data: data?.AdminApp_Company_Employee_delete,
    deleteCompanyEmployee,
    loading,
  };
};
