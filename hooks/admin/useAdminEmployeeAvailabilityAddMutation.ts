import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Availability_add = gql`
  mutation AdminApp_Availability_add(
    $payload: [AddEmployeeAvailabilitySingleInput!]!
  ) {
    AdminApp_Availability_add(payload: $payload)
  }
`;

export const useAdminEmployeeAvailabilityAddMutation = () => {
  const [addAvailability, { data, loading }] = useMutation<any>(
    AdminApp_Availability_add
  );

  return {
    data: data?.AdminApp_Availability_add,
    addAvailability,
    loading,
  };
};
