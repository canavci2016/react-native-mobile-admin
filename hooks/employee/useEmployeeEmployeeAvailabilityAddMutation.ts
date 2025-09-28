import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Employee_Availability_add = gql`
  mutation AdminApp_Employee_Availability_add(
    $payload: [AddAvailabilitySingleInput!]!
  ) {
    AdminApp_Employee_Availability_add(payload: $payload)
  }
`;

export const useEmployeeEmployeeAvailabilityAddMutation = () => {
  const [addEmployeeAvailability, { data, loading }] = useMutation<any>(
    AdminApp_Employee_Availability_add
  );

  return {
    data: data?.AdminApp_Employee_Availability_add,
    addEmployeeAvailability,
    loading,
  };
};
