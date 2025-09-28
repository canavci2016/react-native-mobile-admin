import EmployeeAvailabilityCalendar from "@/components/availability/employee-availibility-calendar";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import React, { useEffect, useState } from "react";

const Availability = () => {
  const [val, setVal] = useState("");
  const [items, setItems] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState();

  useEffect(() => {
    if (items && items.length > 0) {
      setVal(items[0]?.id);
    }
  }, [items]);

  return (
    <Container>
      {isLoading && <LoadingOverlay />}
      <EmployeeAvailabilityCalendar
        setIsLoading={setIsLoading}
        items={items}
        setVal={setVal}
        val={val}
        setItems={setItems}
        selectedDate={selectedDate}
        employeeId={val}
        setSelectedDate={setSelectedDate}
        setIsEmployeeAvailabilityLoading={setIsLoading}
      />
    </Container>
  );
};

export default Availability;
