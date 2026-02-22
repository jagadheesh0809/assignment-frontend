import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function SubmitAssignment() {
  const { id } = useParams();
  const { submitAssignment } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = () => {
    submitAssignment(Number(id));
    navigate("/student");
  };

  return (
    <div className="center">
      <h2>Submit Assignment</h2>
      <input type="file" />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default SubmitAssignment;