import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "React Basics",
      description: "Build simple React App",
      deadline: "2026-03-01",
      submitted: false,
      grade: "",
      feedback: ""
    }
  ]);

  const addAssignment = (assignment) => {
    setAssignments([...assignments, assignment]);
  };

  const submitAssignment = (id) => {
    setAssignments(
      assignments.map(a =>
        a.id === id ? { ...a, submitted: true } : a
      )
    );
  };

  const gradeAssignment = (id, grade, feedback) => {
    setAssignments(
      assignments.map(a =>
        a.id === id ? { ...a, grade, feedback } : a
      )
    );
  };

  return (
    <AppContext.Provider
      value={{ assignments, addAssignment, submitAssignment, gradeAssignment }}
    >
      {children}
    </AppContext.Provider>
  );
};