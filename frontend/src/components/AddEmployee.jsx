import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { addEmp } from "../redux/employeeSlice";

function AddEmployee() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("./eye-phone.jpg");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!photo) {
      setErrorMessage("Profile photo is required");
      return;
    }

    setIsSubmitting(true);

    const employeeData = { ...formData, avatar: photoPreview };

    try {
      await dispatch(addEmp(employeeData)).unwrap();
      navigate("/");
    } catch (error) {
      console.error("Failed to add employee:", error);
      setErrorMessage("Failed to add employee. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const compressImage = (file, maxSizeKB = 100) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          const maxDimension = 800;
          if (width > height) {
            if (width > maxDimension) {
              height *= maxDimension / width;
              width = maxDimension;
            }
          } else {
            if (height > maxDimension) {
              width *= maxDimension / height;
              height = maxDimension;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);
          const base64Length = compressedBase64.length - (compressedBase64.indexOf(",") + 1);
          const sizeInBytes = Math.ceil(base64Length / 4) * 3;
          const sizeInKB = sizeInBytes / 1024;

          if (sizeInKB > maxSizeKB) {
            reject(new Error(`Compressed image is still too large (${Math.round(sizeInKB)}KB)`));
          } else {
            resolve(compressedBase64);
          }
        };
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match("image.*")) {
      setErrorMessage("Please select an image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMessage("Image size must be less than 2MB");
      return;
    }

    setErrorMessage("");

    try {
      const compressedImage = await compressImage(file, 100);
      setPhoto(file);
      setPhotoPreview(compressedImage);
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="add-employee-container">
      <div className="add-employee-header">
        <Link to="/" className="back-arrow">←</Link>
        <h1>Add New Employee</h1>
      </div>

      {errorMessage && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {errorMessage}
          <button className="close-error" onClick={() => setErrorMessage("")}>×</button>
        </div>
      )}

      <div className="personal-info-section">
        <div className="employee-form-layout">
          <div className="photo-section">
            <div className="photo-upload-container">
              <div className="photo-wrapper">
                <img src={photoPreview || "/employee-avatar.png"} alt="Employee Preview" className="employee-photo" />
                <button type="button" className="photo-edit-btn" onClick={() => document.getElementById("photo-input").click()}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M18.5 2.50023C18.8978 2.1024 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1024 21.5 2.50023C21.8978 2.89805 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.1024 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <input id="photo-input" type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: "none" }} required />
             
            </div>
          </div>

        

          <div className="form-section">
            <form onSubmit={handleSubmit} className="add-employee-form">
              <div className="form-grid">
                <div className="form-field">
                  <label>Name*</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter employee name" />
                </div>
                <div className="form-field">
                  <label>Employee ID*</label>
                  <input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} required placeholder="Enter employee ID" />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label>Department*</label>
                  <select name="department" value={formData.department} onChange={handleChange} required>
                    <option value="">Select Department</option>
                    <option value="Design">Design</option>
                    <option value="Development">Development</option>
                    <option value="Marketing">Marketing</option>
                    <option value="HR">HR</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Designation*</label>
                  <select name="designation" value={formData.designation} onChange={handleChange} required>
                    <option value="">Select Designation</option>
                    <option value="Design Lead">Design Lead</option>
                    <option value="Senior Developer">Senior Developer</option>
                    <option value="Marketing Manager">Marketing Manager</option>
                    <option value="HR Manager">HR Manager</option>
                  </select>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label>Project</label>
                  <input type="text" name="project" value={formData.project} onChange={handleChange} placeholder="Enter project name" />
                </div>
                <div className="form-field">
                  <label>Type*</label>
                  <select name="type" value={formData.type} onChange={handleChange} required>
                    <option value="">Select Type</option>
                    <option value="Office">Office</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label>Status*</label>
                  <select name="status" value={formData.status} onChange={handleChange} required>
                    <option value="">Select Status</option>
                    <option value="Permanent">Permanent</option>
                    <option value="Contract">Contract</option>
                    <option value="Intern">Intern</option>
                  </select>
                </div>
                <div className="form-field"></div>
              </div>

              <div className="form-buttons">
                <Link to="/" className="cancel-button">Cancel</Link>
                <button type="submit" className="confirm-button" disabled={isSubmitting || errorMessage}>
                  {isSubmitting ? "Adding..." : "Confirm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;
