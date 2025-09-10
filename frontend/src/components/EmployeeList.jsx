import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearMsg, fetchEmp } from "../redux/employeeSlice";
import placeholder from "./eye-phone.jpg";

function EmployeeList() {
  const { list: empList, status, successMessage } = useSelector((state) => state.employees);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  useEffect(() => { 
    dispatch(fetchEmp()); 
  }, [dispatch]);

  const filteredList = empList.filter(
    (e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.employeeId.toString().includes(search) || e.department.toLowerCase().includes(search.toLowerCase())
  );

  if (status === "loading"){
    return <div className="loading">Loading employees...</div>;
  }

  return (
    <div className="employee-list">
      {successMessage && (
        <div className="success-message">
          <span className="success-icon">✓</span>{successMessage}
          <button className="close-success" onClick={() => dispatch(clearMsg())}>×</button>
        </div>
      )}

      <div className="page-header">
        <h2>Employee</h2>
        <div className="header-actions">
          <div className="search-box">
            <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} className="search-input" />
            <span className="search-icon">🔍</span>
          </div>
          <Link to="/add" className="add-btn"><span className="plus-icon">+</span>Add New Employee</Link>
        </div>
      </div>

      <div className="table-container">
        {filteredList.length === 0 ? (
          <div className="no-records"><p>No records found</p></div>
        ) : (
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee Name</th><th>Employee ID</th><th>Department</th><th>Designation</th><th>Project</th><th>Type</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((e) => (
                <tr key={e.id}>
                  <td>
                    <div className="employee-name">
                      <img src={e.avatar && e.avatar.startsWith("data:image/") ? e.avatar : e.avatar || placeholder} alt={e.name} className="employee-avatar" />
                      {e.name}
                    </div>
                  </td>
                  <td>{e.employeeId}</td>
                  <td>{e.department}</td>
                  <td>{e.designation}</td>
                  <td>{e.project}</td>
                  <td><span className="type-badge">{e.type}</span></td>
                  <td><span className="status-badge">{e.status}</span></td>
                  <td>
                    <div className="action-buttons">
                      <Link to={`/view/${e.id}`} className="action-btn view-btn" title="View"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg></Link>
                      <Link to={`/edit/${e.id}`} className="action-btn edit-btn" title="Edit"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></Link>
                      <Link to={`/delete/${e.id}`} className="action-btn delete-btn" title="Delete"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
