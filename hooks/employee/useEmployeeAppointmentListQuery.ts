import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Employee_Appointment_list = gql`
  query AdminApp_Employee_Appointment_list(
    $employeeId: String
    $endDate: String
    $startDate: String
    $status: UserEmployeeAppointmentStatus
    $userId: String
  ) {
    AdminApp_Employee_Appointment_list(
      employeeId: $employeeId
      endDate: $endDate
      startDate: $startDate
      status: $status
      userId: $userId
    ) {
      id
      status
      createdAt
      user {
        id
        lastName
        name
        userName
      }
      userId
      comment
      employee {
        id
        name
        lastName
        userName
      }
      employeeAvailability {
        id
        startTime
        endTime
        employeeId
        availableDate
      }
    }
  }
`;

export const useEmployeeAppointmentListQuery = (
  employeeId?: string,
  startDate?: string,
  endDate?: string,
  status?: string,
  userId?: string
) => {
  const [getEmployeeAppointmentList, { data, refetch, loading }] =
    useLazyQuery<any>(AdminApp_Employee_Appointment_list, {
      variables: {
        employeeId,
        startDate,
        endDate,
        status,
        userId,
      },
    });

  return {
    data: data?.AdminApp_Employee_Appointment_list,
    getEmployeeAppointmentList,
    refetch,
    loading,
  };
};
