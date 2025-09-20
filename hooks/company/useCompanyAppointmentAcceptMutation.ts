import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Company_Appointment_accept = gql`
  mutation AdminApp_Company_Appointment_accept($comment: String, $id: String!) {
    AdminApp_Company_Appointment_accept(comment: $comment, id: $id)
  }
`;

export const useCompanyAppointmentAcceptMutation = () => {
  const [acceptCompanyAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Company_Appointment_accept
  );

  return {
    data: data?.AdminApp_Company_Appointment_accept,
    acceptCompanyAppointment,
    loading,
  };
};
