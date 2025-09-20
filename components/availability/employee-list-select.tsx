import { useCompanyEmployeeListLazyQuery } from "@/hooks/company/useCompanyEmployeeListLazyQuery";
import { useEmployeeEmployeeListLazyQuery } from "@/hooks/employee/useEmployeeEmployeeListLazyQuery";
import useUserRole from "@/hooks/useUserRole";
import React, { useEffect } from "react";
import SelectInput from "../inputs/SelectInput";

type EmployeeListSelectProps = {
  items: any[];
  setItems: any;
  val: any;
  setVal: any;
  setIsEmployeeListLoading: any;
};

export default function EmployeeListSelect({
  items,
  setItems,
  val,
  setVal,
  setIsEmployeeListLoading,
}: EmployeeListSelectProps) {
  const { isCompany, isLoading } = useUserRole();
  const {
    data: employeeList,
    getEmployeeList,
  } = useEmployeeEmployeeListLazyQuery();
  const {
    data: companyEmployeeList,
    getCompanyEmployeeList,
  } = useCompanyEmployeeListLazyQuery();

  useEffect(() => {
    if (!isLoading) {
      setIsEmployeeListLoading(true);
      isCompany
        ? getCompanyEmployeeList().finally(() =>
            setIsEmployeeListLoading(false)
          )
        : getEmployeeList().finally(() => setIsEmployeeListLoading(false));
    }
  }, [isLoading]);

  useEffect(() => {
    if (employeeList?.length > 0) {
      setItems(
        employeeList.map((item: any) => ({
          ...item,
          fullName: `${item.name} ${item.lastName}`,
        }))
      );
    }

    if (companyEmployeeList?.length > 0) {
      setItems(
        companyEmployeeList.map((item: any) => ({
          ...item,
          fullName: `${item.name} ${item.lastName}`,
        }))
      );
    }
  }, [employeeList, companyEmployeeList]);
  return (
    <SelectInput
      options={items}
      setVal={setVal}
      val={val}
      valueKey="id"
      labelKey="fullName"
      label="Çalışan"
    />
  );
}
