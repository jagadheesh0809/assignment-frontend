import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function StudentDashboard() {
  const { assignments, submitAssignment } = useContext(AppContext);

  const total = assignments.length;
  const submitted = assignments.filter(a => a.submitted).length;
  const pending = total - submitted;

  return (
    <div className="dashboard-container">
      <h1>Student Dashboard</h1>

      {/* Stats */}
      <div className="stats">
        <div className="stat-card">Total: {total}</div>
        <div className="stat-card">Submitted: {submitted}</div>
        <div className="stat-card">Pending: {pending}</div>
      </div>

      {/* Assignment List */}
      {assignments.map((assignment) => {
        const formattedDate = new Date(
          assignment.deadline
        ).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });

        return (
          <div className="card" key={assignment.id}>
            <h3>{assignment.title}</h3>

            <p><strong>Deadline:</strong> {formattedDate}</p>

            <p>
              Status:
              <span
                className={`badge ${
                  assignment.submitted
                    ? "submitted"
                    : "not-submitted"
                }`}
              >
                {assignment.submitted ? " Submitted" : " Pending"}
              </span>
            </p>

            {/* Upload + Submit UI for students */}
            {!assignment.submitted && (
              <AssignmentUploadRow assignment={assignment} submitAssignment={submitAssignment} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function AssignmentUploadRow({ assignment, submitAssignment }) {
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setFile(e.target.files[0] || null);

  const handleUpload = async () => {
    if (!file) return alert("Please choose a file before submitting.");
    setBusy(true);
    try {
      // In a real app, upload `file` to a server or storage service here.
      await new Promise((r) => setTimeout(r, 400));
      submitAssignment(assignment.id, file);
      alert(`Uploaded ${file.name}`);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
      <input type="file" onChange={onChange} />
      <button className="grade-btn" onClick={handleUpload} disabled={busy}>
        {busy ? "Uploading..." : "Upload & Submit"}
      </button>
    </div>
  );
}

export default StudentDashboard;