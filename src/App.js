import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import UploadAssignment from "./pages/UploadAssignment";
import SubmitAssignment from "./pages/SubmitAssignment";
import GradeAssignment from "./pages/GradeAssignment";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/upload" element={<UploadAssignment />} />
        <Route path="/submit/:id" element={<SubmitAssignment />} />
        <Route path="/grade/:id" element={<GradeAssignment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
