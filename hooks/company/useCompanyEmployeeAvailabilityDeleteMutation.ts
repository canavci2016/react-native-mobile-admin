import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_Employee_Availability_delete = gql`
  mutation AdminApp_Company_Employee_Availability_delete($id: String!) {
    AdminApp_Company_Employee_Availability_delete(id: $id)
  }
`;

export const useCompanyEmployeeAvailabilityDeleteMutation = () => {
  const [deleteCompanyEmployeeAvailability, { data, loading }] =
    useMutation<any>(AdminApp_Company_Employee_Availability_delete);

  return {
    data: data?.AdminApp_Company_Employee_Availability_delete,
    deleteCompanyEmployeeAvailability,
    loading,
  };
};
