import { gql, useMutation } from "@apollo/client";

export const AdminApp_Company_Appointment_reject = gql`
  mutation AdminApp_Company_Appointment_reject($comment: String, $id: String!) {
    AdminApp_Company_Appointment_reject(comment: $comment, id: $id)
  }
`;

export const useCompanyAppointmentRejectMutation = () => {
  const [rejectCompanyAppointment, { data, loading }] = useMutation(
    AdminApp_Company_Appointment_reject
  );

  return {
    data: data?.AdminApp_Company_Appointment_reject,
    rejectCompanyAppointment,
    loading,
  };
};
