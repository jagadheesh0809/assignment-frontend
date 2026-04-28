import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import API_BASE from "../config/api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const resetForm = ({ keepRole = false } = {}) => {
    if (!keepRole) setRole("");
    setId("");
    setName("");
    setSubject("");
    setPassword("");
    setIsRegistering(false);
  };

  const handleLogin = async () => {
    try {
      const endpoint =
        role === "student"
          ? `${API_BASE}/api/auth/student-login`
          : `${API_BASE}/api/auth/teacher-login`;

      const body =
        role === "student"
          ? { studentId: id, password }
          : { teacherId: id, password };

      const res = await axios.post(endpoint, body);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "teacher") {
        localStorage.setItem("teacherName", res.data.teacher?.name || name || "Teacher");
        localStorage.setItem("subject", res.data.teacher?.subject || subject || "General");
      } else {
        localStorage.setItem("studentName", res.data.student?.name || name || "Student");
      }

      navigate(res.data.role === "student" ? "/student" : "/teacher");
    } catch (err) {
      alert(err?.response?.data?.message || "Invalid Credentials");
    }
  };

  const handleTeacherRegister = async () => {
    if (!id || !name || !subject || !password) return alert("All fields are required to register");

    try {
      await axios.post(`${API_BASE}/api/auth/teacher-register`, {
        teacherId: id,
        name,
        subject,
        password,
      });

      alert("Teacher account created successfully. Please login.");
      resetForm();
    } catch (err) {
      alert(err?.response?.data?.message || "Registration failed");
    }
  };

  const handleStudentRegister = async () => {
    if (!id || !name || !password) return alert("All fields are required to register");

    try {
      await axios.post(`${API_BASE}/api/auth/student-register`, {
        studentId: id,
        name,
        password,
      });

      alert("Student account created successfully. Please login.");
      resetForm();
    } catch (err) {
      alert(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="ultra-wrapper">
      <div className="ultra-card">
        <h1 className="ultra-title">Online Assignment System</h1>
        <p className="ultra-subtitle">
          {role
            ? `${isRegistering ? "Create your account" : "Login to continue"}`
            : "Choose your role to continue"}
        </p>

        <div className="role-switcher">
          <button
            className={`primary-btn role-btn ${role === "student" ? "role-btn-active" : ""}`}
            onClick={() => {
              setRole("student");
              setId("");
              setName("");
              setSubject("");
              setPassword("");
              setIsRegistering(false);
            }}
          >
            🎓 Student
          </button>

          <button
            className={`grade-btn role-btn ${role === "teacher" ? "role-btn-active" : ""}`}
            onClick={() => {
              setRole("teacher");
              setId("");
              setName("");
              setSubject("");
              setPassword("");
              setIsRegistering(false);
            }}
          >
            👩‍🏫 Teacher
          </button>
        </div>

        {role && (
          <div className="login-form-stack">
            {isRegistering && (
              <input
                placeholder="Full Name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}

            {isRegistering && role === "teacher" && (
              <input
                placeholder="Subject"
                className="form-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            )}

            <input
              placeholder={role === "student" ? "Student ID" : "Teacher ID"}
              className="form-input"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {!isRegistering ? (
              <div className="action-stack">
                <button
                  className="ultra-btn student-ultra"
                  onClick={handleLogin}
                >
                  Login
                </button>

                <button
                  className="grade-btn action-secondary"
                  onClick={() => {
                    setId("");
                    setName("");
                    setSubject("");
                    setPassword("");
                    setIsRegistering(true);
                  }}
                >
                  Register {role === "student" ? "Student" : "Teacher"}
                </button>
              </div>
            ) : (
              <div className="action-stack">
                <button
                  className="primary-btn"
                  onClick={
                    role === "student" ? handleStudentRegister : handleTeacherRegister
                  }
                >
                  Create {role === "student" ? "Student" : "Teacher"} Account
                </button>
                <button
                  className="grade-btn action-secondary"
                  onClick={() => {
                    setId("");
                    setName("");
                    setSubject("");
                    setPassword("");
                    setIsRegistering(false);
                  }}
                >
                  Back to Login
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
