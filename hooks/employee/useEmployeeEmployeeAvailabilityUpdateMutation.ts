import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Employee_Employee_Availability_update = gql`
  mutation AdminApp_Employee_Employee_Availability_update(
    $id: String!
    $payload: UpdateEmployeeAvailabilityInput!
  ) {
    AdminApp_Employee_Employee_Availability_update(id: $id, payload: $payload)
  }
`;

export const useEmployeeEmployeeAvailabilityUpdateMutation = () => {
  const [updateEmployeeAvailability, { data, loading }] = useMutation<any>(
    AdminApp_Employee_Employee_Availability_update
  );

  return {
    data: data?.AdminApp_Employee_Employee_Availability_update,
    updateEmployeeAvailability,
    loading,
  };
};
