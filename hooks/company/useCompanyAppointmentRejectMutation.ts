import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_Appointment_reject = gql`
  mutation AdminApp_Company_Appointment_reject($comment: String, $id: String!) {
    AdminApp_Company_Appointment_reject(comment: $comment, id: $id)
  }
`;

export const useCompanyAppointmentRejectMutation = () => {
  const [rejectCompanyAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Company_Appointment_reject
  );

  return {
    data: data?.AdminApp_Company_Appointment_reject,
    rejectCompanyAppointment,
    loading,
  };
};
