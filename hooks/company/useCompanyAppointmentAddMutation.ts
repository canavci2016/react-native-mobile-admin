import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_Appointment_add = gql`
  mutation AdminApp_Company_Appointment_add($payload:CompanyBookAppointmentInput!) {
    AdminApp_Company_Appointment_add(payload:$payload)
  }
`;

export const useCompanyAppointmentAddMutation = () => {
  const [createCompanyAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Company_Appointment_add
  );

  return {
    data: data?.AdminApp_Company_Appointment_add,
    createCompanyAppointment,
    loading,
  };
};
