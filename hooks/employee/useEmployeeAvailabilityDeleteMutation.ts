import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Employee_Availability_delete = gql`
  mutation AdminApp_Employee_Availability_delete($id: String!) {
    AdminApp_Employee_Availability_delete(id: $id)
  }
`;

export const useEmployeeAvailabilityDeleteMutation = () => {
  const [deleteEmployeeAvailability, { data, loading }] = useMutation<any>(
    AdminApp_Employee_Availability_delete
  );

  return {
    data: data?.AdminApp_Employee_Availability_delete,
    deleteEmployeeAvailability,
    loading,
  };
};
