import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Appointment_add = gql`
  mutation AdminApp_Appointment_add($payload:CompanyBookAppointmentInput!) {
    AdminApp_Appointment_add(payload:$payload)
  }
`;

export const useAdminAppointmentAddMutation = () => {
  const [createAdminAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Appointment_add
  );

  return {
    data: data?.AdminApp_Appointment_add,
    createAdminAppointment,
    loading,
  };
};
