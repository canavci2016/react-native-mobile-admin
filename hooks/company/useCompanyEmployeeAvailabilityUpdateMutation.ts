import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_Employee_Availability_update = gql`
  mutation AdminApp_Company_Employee_Availability_update(
    $id: String!
    $payload: UpdateEmployeeAvailabilityInput!
  ) {
    AdminApp_Company_Employee_Availability_update(id: $id, payload: $payload)
  }
`;

export const useCompanyEmployeeAvailabilityUpdateMutation = () => {
  const [updateCompanyAvailability, { data, loading }] = useMutation<any>(
    AdminApp_Company_Employee_Availability_update
  );

  return {
    data: data?.AdminApp_Company_Employee_Availability_update,
    updateCompanyAvailability,
    loading,
  };
};
