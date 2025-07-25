import { gql, useMutation } from "@apollo/client";

export const AdminApp_Company_Appointment_accept = gql`
  mutation AdminApp_Company_Appointment_accept($comment: String, $id: String!) {
    AdminApp_Company_Appointment_accept(comment: $comment, id: $id)
  }
`;

export const useCompanyAppointmentAcceptMutation = () => {
  const [acceptCompanyAppointment, { data, loading }] = useMutation(
    AdminApp_Company_Appointment_accept
  );

  return {
    data: data?.AdminApp_Company_Appointment_accept,
    acceptCompanyAppointment,
    loading,
  };
};
