import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "Full Stack Assignment 1",
      studentName: "Jagadheesh",
      deadline: "2026-03-01",
      submitted: true,
      grade: 8,
    },
    {
      id: 2,
      title: "Full Stack Assignment 1",
      studentName: "Subramanyam",
      deadline: "2026-03-05",
      submitted: false,
      grade: null,
    },
    {
      id: 3,
      title: "Full Stack Assignment 1",
      studentName: "Vardhan",
      deadline: "2026-03-05",
      submitted: false,
      grade: null,
    },
    {
      id: 4,
      title: "Full Stack Assignment 1",
      studentName: "Nidheesh",
      deadline: "2026-03-05",
      submitted: false,
      grade: null,
    },
  ]);

  const teacherName = "Ch.Nagaraju";
  const subject = "Full Stack";
  const [currentUser, setCurrentUser] = useState(null);

  // ✅ SUBMIT FUNCTION (accepts optional file)
  const submitAssignment = (id, file = null) => {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === id
          ? {
              ...assignment,
              submitted: true,
              submittedAt: new Date().toISOString(),
              fileName: file ? file.name : assignment.fileName || null,
            }
          : assignment
      )
    );
  };

  // Grade an assignment
  const gradeAssignment = (id, grade, feedback = "") => {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === id
          ? { ...assignment, grade: Number(grade), feedback }
          : assignment
      )
    );
  };

  // Add a new assignment (teacher creates for a student)
  const addAssignment = ({ title, studentName, deadline }) => {
    setAssignments((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((a) => a.id)) + 1 : 1;
      const newAssignment = {
        id: nextId,
        title,
        studentName,
        deadline,
        submitted: false,
        grade: null,
      };
      return [newAssignment, ...prev];
    });
  };

  return (
    <AppContext.Provider
      value={{ assignments, submitAssignment, gradeAssignment, addAssignment, teacherName, subject, currentUser, setCurrentUser }}
    >
      {children}
    </AppContext.Provider>
  );
};