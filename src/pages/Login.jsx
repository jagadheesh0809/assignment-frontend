import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

function Login() {
  const navigate = useNavigate();
  const { setCurrentUser } = useContext(AppContext);
  const [showChooser, setShowChooser] = useState(false);

  const students = ["Jagadheesh", "Subramanyam", "Vardhan", "Nidheesh"];

  const chooseStudent = (name) => {
    setCurrentUser(name);
    navigate('/student');
  };

  return (
    <div className="ultra-wrapper">
      <div className="ultra-card">
        <h1 className="ultra-title">Online Assignment System</h1>
        <p className="ultra-subtitle">Select your role to continue</p>

        <div className="ultra-buttons">
          <div style={{ position: 'relative' }}>
            <button
              className="ultra-btn student-ultra"
              onClick={() => setShowChooser(true)}
            >
              🎓 Student Login
            </button>

            {showChooser && (
              <div style={{ position: 'absolute', top: '110%', left: 0, background: 'var(--glass)', padding: 12, borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.4)' }}>
                <div style={{ marginBottom: 8, fontWeight: 700, color: 'white' }}>Who are you?</div>
                {students.map((s) => (
                  <button key={s} onClick={() => chooseStudent(s)} style={{ display: 'block', marginBottom: 6, width: '100%' }} className="primary-btn">{s}</button>
                ))}
                <button onClick={() => setShowChooser(false)} style={{ marginTop: 6 }} className="grade-btn">Cancel</button>
              </div>
            )}
          </div>

          <button
            className="ultra-btn teacher-ultra"
            onClick={() => navigate("/teacher")}
          >
            👩‍🏫 Teacher Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;