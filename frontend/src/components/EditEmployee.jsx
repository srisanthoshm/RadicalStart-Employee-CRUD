import React,{useState,useEffect} from "react";
import {useDispatch,useSelector} from "react-redux";
import {useNavigate,useParams,Link} from "react-router-dom";
import {updEmp} from "../redux/employeeSlice";

function EditEmployee(){
  const {id}=useParams();
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const employee=useSelector(state=>state.employees.list.find(emp=>emp.id.toString()===id));

  const [formData,setFormData]=useState({name:"",employeeId:"",department:"",designation:"",project:"",type:"",status:""});
  const [photo,setPhoto]=useState(null);
  const [photoPreview,setPhotoPreview]=useState("./eye-phone.jpg");

  useEffect(()=>{
    if(employee){
      setFormData({name:employee.name||"",employeeId:employee.employeeId||"",department:employee.department||"",designation:employee.designation||"",project:employee.project||"",type:employee.type||"",status:employee.status||""});
      setPhotoPreview(employee.avatar||"/placeholder.svg");
    }
  },[employee]);

  function handleChange(e) {
  setFormData({...formData, [e.target.name]: e.target.value});
}

function handlePhotoChange(e) {
  const file = e.target.files[0];
  if(file){
    setPhoto(file);
    const reader = new FileReader();
    reader.onloadend = function() { setPhotoPreview(reader.result); };
    reader.readAsDataURL(file);
  }
}
function handleSubmit(e) {
  e.preventDefault();
  const employeeData = {...formData, avatar: photo ? photoPreview : employee.avatar};
  dispatch(updEmp({id, data: employeeData}))
    .unwrap()
    .then(function() { navigate("/"); })
    .catch(function(err) { console.error("Failed to update:", err); });
}

if(!employee){ 
  
  return <div className="loading">Employee not found</div>
 }

  return(
    <div className="add-employee-container">
      <div className="add-employee-header">
        <Link to="/" className="back-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
        <h1>Edit Employee Details</h1>
      </div>

      <div className="personal-info-section">
        <div className="section-header-blue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span>Personal Information</span>
        </div>

        <div className="employee-form-layout">
          <div className="photo-section">
            <div className="photo-upload-container">
              <div className="photo-wrapper">
                <img src={photoPreview||"/placeholder.svg"} alt={formData.name||"Employee"} className="employee-photo"/>
                <button type="button" className="photo-edit-btn" onClick={()=>document.getElementById("edit-photo-input").click()}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18.5 2.50023C18.8978 2.1024 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1024 21.5 2.50023C21.8978 2.89805 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.1024 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
              <input id="edit-photo-input" type="file" accept="image/*" onChange={handlePhotoChange} style={{display:"none"}}/>
            </div>
          </div>

          <div className="form-section">
            <form onSubmit={handleSubmit} className="add-employee-form">
              <div className="form-grid">
                <div className="form-field"><label>Name*</label><input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter employee name"/></div>
                <div className="form-field"><label>Employee ID*</label><input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} required placeholder="Enter employee ID"/></div>
              </div>

              <div className="form-grid">
                <div className="form-field"><label>Department*</label><select name="department" value={formData.department} onChange={handleChange} required><option value="">Select Department</option><option value="Design">Design</option><option value="Development">Development</option><option value="Marketing">Marketing</option><option value="HR">HR</option></select></div>
                <div className="form-field"><label>Designation*</label><select name="designation" value={formData.designation} onChange={handleChange} required><option value="">Select Designation</option><option value="Design Lead">Design Lead</option><option value="Senior Developer">Senior Developer</option><option value="Marketing Manager">Marketing Manager</option><option value="HR Manager">HR Manager</option></select></div>
              </div>

              <div className="form-grid">
                <div className="form-field"><label>Project</label><input type="text" name="project" value={formData.project} onChange={handleChange} placeholder="Enter project name"/></div>
                <div className="form-field"><label>Type*</label><select name="type" value={formData.type} onChange={handleChange} required><option value="">Select Type</option><option value="Office">Office</option><option value="Remote">Remote</option><option value="Hybrid">Hybrid</option></select></div>
              </div>

              <div className="form-grid">
                <div className="form-field"><label>Status*</label><select name="status" value={formData.status} onChange={handleChange} required><option value="">Select Status</option><option value="Permanent">Permanent</option><option value="Contract">Contract</option><option value="Intern">Intern</option></select></div>
                <div className="form-field"></div>
              </div>

              <div className="form-buttons">
                <Link to="/" className="cancel-button">Cancel</Link>
                <button type="submit" className="confirm-button">Confirm</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditEmployee;
