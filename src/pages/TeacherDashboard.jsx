import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

function TeacherDashboard() {
  const { assignments } = useContext(AppContext);

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>Teacher Panel</h2>
        <p>Dashboard</p>
      </div>

      <div className="main">
        <div className="topbar">
          <h1>Teacher Dashboard</h1>
          <Link to="/upload">
            <button className="primary-btn">+ Upload Assignment</button>
          </Link>
        </div>

        <div className="assignment-grid">
          {assignments.map(a => (
            <div className="card" key={a.id}>
              <h3>{a.title}</h3>
              <p>Status: {a.submitted ? "Submitted" : "Not Submitted"}</p>

              <Link to={`/grade/${a.id}`}>
                <button>Grade</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;