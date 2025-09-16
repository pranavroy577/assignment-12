import React from "react";
import { useSelector } from "react-redux";
import { selectEmployees } from "./employeeSlice";

const EmployeeList = () => {
  const employees = useSelector(selectEmployees);

  return (
    <div className="container mt-4">
      <div className="row">
        {employees.map((emp) => (
          <div key={emp.id} className="col-md-4 mb-3">
            <div className="card shadow h-100">
              <div className="card-body text-center">
                <img
                  src={`https://ui-avatars.com/api/?name=${emp.name}&background=random`}
                  alt={emp.name}
                  className="rounded-circle mb-3"
                  width="80"
                  height="80"
                />
                <h5 className="card-title text-capitalize">{emp.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{emp.position}</h6>
                <p className="card-text">{emp.email}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
