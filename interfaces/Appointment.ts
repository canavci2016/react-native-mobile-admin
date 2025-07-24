import { Employee } from "./Employee";
import { EmployeeAvailability } from "./EmployeeAvailability";
import { User } from "./User";

export interface Appointment {
  id?: string;
  status: string;
  user: User;
  userId: string;
  employee: Employee;
  employeeAvailability: EmployeeAvailability;
  comment: string;
  createdAt: string;
}
