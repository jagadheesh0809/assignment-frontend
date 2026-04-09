import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5002";

function GradeAssignment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [assignment, setAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [gradeInput, setGradeInput] = useState({});
  const [feedbackInput, setFeedbackInput] = useState({});

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [asmntRes, subsRes] = await Promise.all([
        axios.get(`${API_BASE}/api/assignments/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_BASE}/api/assignments/${id}/submissions`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setAssignment(asmntRes.data);
      setSubmissions(subsRes.data);

      const grades = {};
      const feeds = {};
      subsRes.data.forEach(sub => {
        grades[sub._id] = sub.grade || "";
        feeds[sub._id] = sub.feedback || "";
      });
      setGradeInput(grades);
      setFeedbackInput(feeds);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch assignment details.");
    }
  };

  const handleSave = async (subId) => {
    try {
      await axios.post(
        `${API_BASE}/api/assignments/submissions/${subId}/grade`,
        { grade: gradeInput[subId], feedback: feedbackInput[subId] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Grade saved successfully!");
      fetchData();
    } catch (err) {
      alert("Failed to save grade: " + err.message);
    }
  };

  if (!assignment) return <div className="ultra-wrapper"><h2 style={{color: "white"}}>Loading...</h2></div>;

  return (
    <div className="dashboard-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2>Grading: {assignment.title}</h2>
        <button className="grade-btn" onClick={() => navigate("/teacher")}>Back to Dashboard</button>
      </div>

      <p style={{ opacity: 0.8, marginBottom: 24 }}>{assignment.description}</p>

      {submissions.length === 0 && <p>No submissions found for this assignment.</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {submissions.map((sub) => (
          <div className="card" key={sub._id} style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <h3>{sub.studentId?.name}</h3>
              <p style={{ opacity: 0.8, fontSize: 13 }}>ID: {sub.studentId?.studentId}</p>
              <p style={{ marginTop: 8 }}>
                Submitted: {new Date(sub.submittedAt).toLocaleString()}
              </p>
              <a 
                href={`${API_BASE}${sub.fileUrl}`} 
                target="_blank" 
                rel="noreferrer" 
                style={{ display: "inline-block", marginTop: 12, padding: "8px 12px", background: "#00c6ff", color: "#000", borderRadius: 4, textDecoration: "none", fontWeight: "bold" }}
              >
                View PDF
              </a>
            </div>

            <div style={{ flex: 1, minWidth: 300, display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                type="text"
                placeholder="Grade (e.g. A, 95/100)"
                value={gradeInput[sub._id] || ""}
                onChange={(e) => setGradeInput({ ...gradeInput, [sub._id]: e.target.value })}
                className="form-input"
                style={{ width: "100%", margin: 0 }}
              />
              <textarea
                placeholder="Feedback (optional)"
                value={feedbackInput[sub._id] || ""}
                onChange={(e) => setFeedbackInput({ ...feedbackInput, [sub._id]: e.target.value })}
                className="form-input"
                style={{ width: "100%", margin: 0, minHeight: 60 }}
              />
              <button className="primary-btn" onClick={() => handleSave(sub._id)}>
                Save Grade
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GradeAssignment;