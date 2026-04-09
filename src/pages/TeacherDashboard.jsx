import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement);
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5002";

function TeacherDashboard() {
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([]);
  const [submissionsCount, setSubmissionsCount] = useState({});
  const [gradedCount, setGradedCount] = useState({});

  const teacherName = localStorage.getItem("teacherName") || "Teacher";
  const subject = localStorage.getItem("subject") || "";
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/api/assignments`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Filter assignments created by this teacher
      // For a better design, the backend should do this or we just accept the teacher is the user
      // But `/api/assignments` returns all. Let's assume the teacher only sees theirs.
      // Wait, `/api/assignments` currently returns all, let's filter:
      const teacherId = JSON.parse(atob(token.split('.')[1])).id; 
      const myAsmts = data.filter(a => a.teacherId?._id === teacherId || a.teacherId === teacherId);
      
      setAssignments(myAsmts);

      const subCounts = {};
      const gradCounts = {};
      for (let a of myAsmts) {
        const { data: subs } = await axios.get(`${API_BASE}/api/assignments/${a._id}/submissions`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        subCounts[a._id] = subs.length;
        gradCounts[a._id] = subs.filter(s => s.grade !== null).length;
      }
      setSubmissionsCount(subCounts);
      setGradedCount(gradCounts);

    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async () => {
    if (!title || !deadline) return alert("Title and Deadline are required");
    try {
      await axios.post(`${API_BASE}/api/assignments`, { title, description, deadline }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Assignment created!");
      setTitle("");
      setDescription("");
      setDeadline("");
      fetchData();
    } catch (err) {
      alert("Failed to create: " + err.message);
    }
  };

  const totalAssignments = assignments.length;
  const totalSubmissions = Object.values(submissionsCount).reduce((a, b) => a + b, 0);
  const totalGraded = Object.values(gradedCount).reduce((a, b) => a + b, 0);

  const dataChart = {
    labels: ["Assignments", "Submissions", "Graded"],
    datasets: [
      {
        label: "Statistics",
        data: [totalAssignments, totalSubmissions, totalGraded],
        backgroundColor: ["#00c6ff", "#ff6a00", "#00ff99"],
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0 }}>Teacher Dashboard</h1>
          <div style={{ color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>{teacherName} — <span style={{ fontWeight: 500 }}>{subject}</span></div>
        </div>
        <button className="grade-btn" onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}>Logout</button>
      </div>

      <div className="create-assignment" style={{ marginBottom: 20 }}>
        <h3>Create New Assignment</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ flex: 1 }} />
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="Description..." value={description} onChange={(e) => setDescription(e.target.value)} style={{ flex: 1 }} />
            <button className="primary-btn" onClick={handleCreate}>Publish</button>
          </div>
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">Total Assignments: {totalAssignments}</div>
        <div className="stat-card">Total Submissions: {totalSubmissions}</div>
        <div className="stat-card">Graded: {totalGraded}</div>
      </div>

      <div style={{ maxWidth: "500px", marginBottom: "30px", background: "rgba(0,0,0,0.3)", padding: 20, borderRadius: 16 }}>
        <Bar data={dataChart} options={{ plugins: { legend: { labels: { color: "white" } } }, scales: { x: { ticks: { color: "white" } }, y: { ticks: { color: "white" } } } }} />
      </div>

      <h2 style={{ marginTop: 30 }}>My Assignments</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {assignments.map((assignment) => {
          const subs = submissionsCount[assignment._id] || 0;
          const graded = gradedCount[assignment._id] || 0;
          const formattedDate = new Date(assignment.deadline).toLocaleDateString("en-IN");
          return (
            <div className="card" key={assignment._id} style={{ width: "100%", maxWidth: 400 }}>
              <h3>{assignment.title}</h3>
              <p style={{ opacity: 0.8, marginBottom: 8 }}>{assignment.description}</p>
              <p><strong>Deadline:</strong> {formattedDate}</p>
              <p><strong>Submissions:</strong> {subs} (Graded: {graded})</p>

              <button
                className="grade-btn"
                style={{ marginTop: 12, width: "100%" }}
                onClick={() => navigate(`/grade/${assignment._id}`)}
              >
                View & Grade Submissions
              </button>
            </div>
          );
        })}
        {assignments.length === 0 && <p>No assignments created yet.</p>}
      </div>
    </div>
  );
}

export default TeacherDashboard;