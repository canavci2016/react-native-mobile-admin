import { gql, TypedDocumentNode } from "@apollo/client";


type TAdminApp_Appointment_list = {
  AdminApp_Appointment_list: {
    id: string;
    status: string;
    createdAt: string;
    user: {
      id: string
      lastName: string;
      name: string;
      userName: string;
    }
    userId: string;
    comment: string;
    employee: {
      id: string
      name: string
      lastName: string
      userName: string
    }
    employeeAvailability: {
      id: string
      startTime: string
      endTime: string
      employeeId: string
      availableDate: string
    }
  }[];
};


export const AdminApp_Appointment_list: TypedDocumentNode<TAdminApp_Appointment_list> = gql`
  query AdminApp_Appointment_list(
    $employeeId: String
    $endDate: String
    $startDate: String
    $status: UserEmployeeAppointmentStatus
    $userId: String,
    $pagination: PaginationInput 
  ) {
    AdminApp_Appointment_list(
      employeeId: $employeeId
      endDate: $endDate
      startDate: $startDate
      status: $status
      userId: $userId,
      pagination: $pagination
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