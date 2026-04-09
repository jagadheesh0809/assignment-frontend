import { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5002";

function StudentDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [mySubmissions, setMySubmissions] = useState({});
  const studentName = localStorage.getItem("studentName") || "Student";
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: asmts } = await axios.get(`${API_BASE}/api/assignments`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAssignments(asmts);

      // We should ideally have an endpoint to fetch all submissions for a user,
      // but for simplicity we will fetch for each assignment, or just fetch them one by one.
      // Or we can add an endpoint!
      // Let's do a loop for now (not optimal but simple):
      const subms = {};
      for (let a of asmts) {
        const { data } = await axios.get(`${API_BASE}/api/assignments/${a._id}/submissions`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (data.length > 0) {
          subms[a._id] = data[0]; // Assuming one submission per assignment per student
        }
      }
      setMySubmissions(subms);
    } catch (err) {
      console.error(err);
    }
  };

  const total = assignments.length;
  const submitted = Object.keys(mySubmissions).length;
  const pending = total - submitted;

  return (
    <div className="dashboard-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0 }}>Student Dashboard</h1>
          <div style={{ color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>Welcome, {studentName}</div>
        </div>
        <button className="grade-btn" onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}>Logout</button>
      </div>

      <div className="stats">
        <div className="stat-card">Total: {total}</div>
        <div className="stat-card">Submitted: {submitted}</div>
        <div className="stat-card">Pending: {pending}</div>
      </div>

      {assignments.map((assignment) => {
        const submission = mySubmissions[assignment._id];
        const isSubmitted = !!submission;
        const formattedDate = new Date(assignment.deadline).toLocaleDateString("en-IN", {
          day: "2-digit", month: "short", year: "numeric",
        });

        return (
          <div className="card" key={assignment._id}>
            <h3>{assignment.title}</h3>
            <p style={{ opacity: 0.8 }}>{assignment.description}</p>
            <p><strong>Teacher:</strong> {assignment.teacherId?.name} ({assignment.teacherId?.subject})</p>
            <p><strong>Deadline:</strong> {formattedDate}</p>

            <p>
              Status:
              <span className={`badge ${isSubmitted ? "submitted" : "not-submitted"}`}>
                {isSubmitted ? " Submitted" : " Pending"}
              </span>
            </p>

            {isSubmitted && submission.grade && (
              <div style={{ marginTop: 10, padding: 10, background: "rgba(255,255,255,0.1)", borderRadius: 8 }}>
                <strong>Grade:</strong> {submission.grade} <br/>
                <strong>Feedback:</strong> {submission.feedback}
              </div>
            )}

            {!isSubmitted && (
              <AssignmentUploadRow 
                assignmentId={assignment._id} 
                token={token}
                onSuccess={fetchData} 
              />
            )}
            {isSubmitted && (
              <div style={{ marginTop: 8 }}>
                <a href={`${API_BASE}${submission.fileUrl}`} target="_blank" rel="noreferrer" style={{ color: "#00c6ff" }}>
                  View Uploaded File
                </a>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function AssignmentUploadRow({ assignmentId, token, onSuccess }) {
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setFile(e.target.files[0] || null);

  const handleUpload = async () => {
    if (!file) return alert("Please choose a file before submitting.");
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      await axios.post(`${API_BASE}/api/assignments/${assignmentId}/submit`, formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data" 
        }
      });
      alert(`Uploaded ${file.name} successfully!`);
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
      <input type="file" onChange={onChange} accept=".pdf,.doc,.docx" />
      <button className="primary-btn" onClick={handleUpload} disabled={busy}>
        {busy ? "Uploading..." : "Upload & Submit"}
      </button>
    </div>
  );
}

export default StudentDashboard;