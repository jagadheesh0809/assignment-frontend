import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Online Assignment System</h1>
        <p>Select your role to continue</p>

        <div className="role-buttons">
          <button 
            className="student-btn"
            onClick={() => navigate("/student")}
          >
            🎓 Student Login
          </button>

          <button 
            className="teacher-btn"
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