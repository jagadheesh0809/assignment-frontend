import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement);

function TeacherDashboard() {
  const { assignments, addAssignment, teacherName, subject } = useContext(AppContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [studentName, setStudentName] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleCreate = () => {
    if (!title || !studentName || !deadline) return alert("Please fill all fields");
    addAssignment({ title, studentName, deadline });
    setTitle("");
    setStudentName("");
    setDeadline("");
  };

  const total = assignments.length;
  const submitted = assignments.filter(a => a.submitted).length;
  const graded = assignments.filter(a => a.grade !== null).length;

  const data = {
    labels: ["Submitted", "Not Submitted", "Graded"],
    datasets: [
      {
        label: "Statistics",
        data: [submitted, total - submitted, graded],
        backgroundColor: ["#00c6ff", "#ff6a00", "#00ff99"],
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div>
          <h1 style={{ margin: 0 }}>Teacher Dashboard</h1>
          <div style={{ color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>{teacherName} — <span style={{ fontWeight: 500 }}>{subject}</span></div>
        </div>
        <div style={{ textAlign: "right", color: "rgba(255,255,255,0.85)" }}>
          <div style={{ fontSize: 14 }}>Total Students: <strong style={{ color: "white" }}>{total}</strong></div>
          <div style={{ fontSize: 13 }}>Submitted: <strong style={{ color: "white" }}>{submitted}</strong></div>
        </div>
      </div>
      {/* Create new assignment */}
      <div className="create-assignment" style={{ marginBottom: 20 }}>
        <h3>Create Assignment</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
          <button className="primary-btn" onClick={handleCreate}>Create</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat-card">Total: {total}</div>
        <div className="stat-card">Submitted: {submitted}</div>
        <div className="stat-card">Graded: {graded}</div>
      </div>

      {/* CHART */}
      <div style={{ maxWidth: "500px", marginBottom: "30px" }}>
        <Bar data={data} />
      </div>

      {/* ASSIGNMENT LIST */}
      <div style={{ display: "flex", gap: 18, marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Submitted Students</h3>
          {assignments.filter(a => a.submitted).length === 0 && <div className="card">None yet</div>}
          {assignments.filter(a => a.submitted).map(a => (
            <div className="card" key={"s-"+a.id}>
              <strong>{a.studentName}</strong>
              <div style={{ fontSize: 13, opacity: 0.85 }}>{a.title}</div>
              <div style={{ marginTop: 8 }}>Grade: {a.grade ?? 'Not Graded'}</div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Not Submitted</h3>
          {assignments.filter(a => !a.submitted).length === 0 && <div className="card">Everyone submitted</div>}
          {assignments.filter(a => !a.submitted).map(a => (
            <div className="card" key={"n-"+a.id}>
              <strong>{a.studentName}</strong>
              <div style={{ fontSize: 13, opacity: 0.85 }}>{a.title}</div>
              <div style={{ marginTop: 8 }}>Deadline: {a.deadline}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ASSIGNMENT LIST (actions) */}
      {assignments.map((assignment) => (
        <div className="card" key={assignment.id}>
          <h3>{assignment.studentName}</h3>
          <p><strong>Assignment:</strong> {assignment.title}</p>

          <p>
            Status:
            <span
              className={`badge ${
                assignment.submitted ? "submitted" : "not-submitted"
              }`}
            >
              {assignment.submitted ? " Submitted" : " Not Submitted"}
            </span>
          </p>

          <p><strong>Grade:</strong> {assignment.grade ?? "Not Graded"}</p>

          <button
            className="grade-btn"
            onClick={() => navigate(`/grade/${assignment.id}`)}
          >
            Grade Assignment
          </button>
        </div>
      ))}
    </div>
  );
}

export default TeacherDashboard;