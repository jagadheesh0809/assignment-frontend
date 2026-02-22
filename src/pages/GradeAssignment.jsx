import { useParams, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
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
      <input placeholder="Grade" onChange={e => setGrade(e.target.value)} />
      <textarea placeholder="Feedback" onChange={e => setFeedback(e.target.value)} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}

export default GradeAssignment;