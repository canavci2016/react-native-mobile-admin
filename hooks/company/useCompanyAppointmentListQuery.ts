import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_Appointment_list = gql`
  query AdminApp_Company_Appointment_list(
    $employeeId: String
    $endDate: String
    $startDate: String
    $status: UserEmployeeAppointmentStatus
    $userId: String
  ) {
    AdminApp_Company_Appointment_list(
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

export const useCompanyAppointmentListQuery = (
  employeeId?: string,
  startDate?: string,
  endDate?: string,
  status?: string,
  userId?: string
) => {
  const [getCompanyAppointmentList, { data, refetch, loading }] =
    useLazyQuery<any>(AdminApp_Company_Appointment_list, {
      variables: {
        employeeId,
        startDate,
        endDate,
        status,
        userId,
      },
    });

  return {
    data: data?.AdminApp_Company_Appointment_list,
    getCompanyAppointmentList,
    refetch,
    loading,
  };
};
