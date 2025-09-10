import { useEffect } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useParams,Link } from "react-router-dom";
import { fetchEmp } from "../redux/employeeSlice";

const ViewEmployee=()=>{
  const {id}=useParams();
  const dispatch=useDispatch();
  const {list:employees,status}=useSelector((state)=>state.employees);

  useEffect(()=>{
    dispatch(fetchEmp())
  },[dispatch]);

  const employee=employees.find((emp)=>emp.id===id);

  if(status==="loading"){
    return <div className="loading">Loading employee...</div>;
  } 
  if(!employee){
    return <div className="loading">Employee not found</div>;

  } 
  return(
    <div className="view-employee">
      <div className="page-header"><Link to="/" className="back-btn">← Back to Employee List</Link></div>
      <div className="form-section">
        <div className="section-header"><span className="section-icon">👤</span><h3>Personal Information</h3></div>
        <div className="employee-view-layout">
          <div className="photo-section">
            <div className="employee-avatar-section">
              <img src={employee.avatar||"/placeholder.svg?height=120&width=120&query=employee avatar"} alt={employee.name} className="employee-avatar-large"/>
            </div>
          </div>
          <div className="details-section">
            <div className="details-grid">
              <div className="detail-row">
                <div className="detail-group"><label>Name</label><p>{employee.name}</p></div>
                <div className="detail-group"><label>Employee ID</label><p>{employee.employeeId}</p></div>
              </div>
              <div className="detail-row">
                <div className="detail-group"><label>Department</label><p>{employee.department}</p></div>
                <div className="detail-group"><label>Designation</label><p>{employee.designation}</p></div>
              </div>
              <div className="detail-row">
                <div className="detail-group"><label>Project</label><p>{employee.project}</p></div>
                <div className="detail-group"><label>Type</label><p>{employee.type}</p></div>
              </div>
              <div className="detail-row">
                <div className="detail-group"><label>Status</label><p>{employee.status}</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
};

export default ViewEmployee;
