import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

function StudentDashboard() {
  const { assignments } = useContext(AppContext);

  const submitted = assignments.filter(a => a.submitted).length;
  const pending = assignments.length - submitted;

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>Student Panel</h2>
        <p>Dashboard</p>
      </div>

      <div className="main">
        <div className="topbar">
          <h1>Student Dashboard</h1>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h3>Total</h3>
            <p>{assignments.length}</p>
          </div>
          <div className="stat-card">
            <h3>Submitted</h3>
            <p>{submitted}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pending}</p>
          </div>
        </div>

        <div className="assignment-grid">
          {assignments.map(a => (
            <div className="card" key={a.id}>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <p><strong>Deadline:</strong> {a.deadline}</p>

              <span className={a.submitted ? "badge submitted" : "badge pending"}>
                {a.submitted ? "Submitted" : "Pending"}
              </span>

              {!a.submitted && (
                <Link to={`/submit/${a.id}`}>
                  <button>Submit</button>
                </Link>
              )}

              {a.grade && (
                <div className="grade-box">
                  <p><strong>Grade:</strong> {a.grade}</p>
                  <p><strong>Feedback:</strong> {a.feedback}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;