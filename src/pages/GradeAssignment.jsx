import React, { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function GradeAssignment() {
  const { id } = useParams();
  const { gradeAssignment } = useContext(AppContext);
  const navigate = useNavigate();

  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSave = () => {
    gradeAssignment(Number(id), grade, feedback);
    navigate("/teacher");
  };

  return (
    <div className="center">
      <h2>Grade Assignment</h2>

      <input
        type="number"
        placeholder="Enter Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />

      <textarea
        placeholder="Enter Feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />

      <button onClick={handleSave} className="primary-btn">
        Save Grade
      </button>
    </div>
  );
}

export default GradeAssignment;