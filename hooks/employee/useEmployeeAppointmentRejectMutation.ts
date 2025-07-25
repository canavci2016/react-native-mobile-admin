import { gql, useMutation } from "@apollo/client";

export const AdminApp_Employee_Appointment_reject = gql`
  mutation AdminApp_Employee_Appointment_reject(
    $comment: String
    $id: String!
  ) {
    AdminApp_Employee_Appointment_reject(comment: $comment, id: $id)
  }
`;

export const useEmployeeAppointmentRejectMutation = () => {
  const [rejectEmployeeAppointment, { data, loading }] = useMutation(
    AdminApp_Employee_Appointment_reject
  );

  return {
    data: data?.AdminApp_Employee_Appointment_reject,
    rejectEmployeeAppointment,
    loading,
  };
};
