import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { delEmp } from "../redux/employeeSlice";
import { Trash2 } from "lucide-react";

function DeleteEmployee() {
  const params = useParams();
  const id = params.id;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employee = useSelector(function(state) {
    return state.employees.list.find(function(emp) {
      return emp.id === id;
    });
  });

  function handleDelete() {
    dispatch(delEmp(id)).unwrap()
      .then(function() {
        navigate("/");
      })
      .catch(function(err) {
        console.error("Delete failed:", err);
      });
  }

  function handleCancel() {
    navigate("/");
  }

  if (!employee) {
    return <div className="loading">Employee not found</div>;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-icon-container">
          <div className="modal-icon">
            <Trash2 className="modal-icon-svg"/>
          </div>
        </div>
        <h3 className="modal-title">
          Are you sure you want to Delete <span className="employee-name-text">{employee.name}?</span>
        </h3>
        <div className="modal-buttons">
          <button onClick={handleCancel} className="modal-btn cancel-btn">Cancel</button>
          <button onClick={handleDelete} className="modal-btn confirm-btn">Yes</button>
        </div>
      </div>
    </div>
  );
}

export default DeleteEmployee;
