import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { fetchEmp } from "./redux/employeeSlice";
import Dashboard from "./components/Dashboard";
import EmployeeList from "./components/EmployeeList";
import AddEmployee from "./components/AddEmployee";
import ViewEmployee from "./components/ViewEmployee";
import EditEmployee from "./components/EditEmployee";
import DeleteEmployee from "./components/DeleteEmployee";

import "./styles/App.css";

function App() {
  const dispatch = useDispatch();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    dispatch(fetchEmp()); // fetch employees on app start
    setLoaded(true);      // mark as loaded
  }, [dispatch]);

  if (!loaded) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />}>
            <Route index element={<EmployeeList />} />
            <Route path="add" element={<AddEmployee />} />
            <Route path="view/:id" element={<ViewEmployee />} />
            <Route path="edit/:id" element={<EditEmployee />} />
            <Route path="delete/:id" element={<DeleteEmployee />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
