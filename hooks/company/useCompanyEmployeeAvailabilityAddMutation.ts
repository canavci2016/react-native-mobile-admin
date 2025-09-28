import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_Employee_Availability_add = gql`
  mutation AdminApp_Company_Employee_Availability_add(
    $payload: [AddEmployeeAvailabilitySingleInput!]!
  ) {
    AdminApp_Company_Employee_Availability_add(payload: $payload)
  }
`;

export const useCompanyEmployeeAvailabilityAddMutation = () => {
  const [addCompanyAvailability, { data, loading }] = useMutation<any>(
    AdminApp_Company_Employee_Availability_add
  );

  return {
    data: data?.AdminApp_Company_Employee_Availability_add,
    addCompanyAvailability,
    loading,
  };
};
