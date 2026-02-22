import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function UploadAssignment() {
  const { addAssignment } = useContext(AppContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = () => {
    addAssignment({
      id: Date.now(),
      title,
      description: desc,
      deadline,
      submitted: false,
      grade: "",
      feedback: ""
    });

    navigate("/teacher");
  };

  return (
    <div className="center">
      <h2>Upload Assignment</h2>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <input placeholder="Description" onChange={e => setDesc(e.target.value)} />
      <input type="date" onChange={e => setDeadline(e.target.value)} />
      <button onClick={handleSubmit}>Upload</button>
    </div>
  );
}

export default UploadAssignment;