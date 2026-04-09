import React, { createContext, useEffect, useMemo, useState } from "react";

export const AppContext = createContext();

const BASE_ASSIGNMENTS = [
  { id: 1, title: "FSAD Review 1", studentName: "Student A", deadline: "2026-04-05", submitted: false, grade: null, feedback: "" },
  { id: 2, title: "DBMS Assignment", studentName: "Student B", deadline: "2026-04-08", submitted: true, grade: "A", feedback: "Well done" },
];

const load = () => {
  try {
    const raw = localStorage.getItem("assignments");
    return raw ? JSON.parse(raw) : BASE_ASSIGNMENTS;
  } catch (err) {
    return BASE_ASSIGNMENTS;
  }
};

export function AppProvider({ children }) {
  const [assignments, setAssignments] = useState(load);
  const [teacherName, setTeacherName] = useState(() => localStorage.getItem("teacherName") || "Mrs. Smith");
  const [subject, setSubject] = useState(() => localStorage.getItem("subject") || "Mathematics");

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem("teacherName", teacherName);
  }, [teacherName]);

  useEffect(() => {
    localStorage.setItem("subject", subject);
  }, [subject]);

  const addAssignment = (payload) => {
    setAssignments((prev) => [
      ...prev,
      {
        id: prev.length ? Math.max(...prev.map((a) => a.id)) + 1 : 1,
        title: payload.title,
        studentName: payload.studentName,
        deadline: payload.deadline,
        submitted: false,
        grade: null,
        feedback: "",
      },
    ]);
  };

  const submitAssignment = (id) => {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, submitted: true } : a)));
  };

  const gradeAssignment = (id, grade, feedback) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              grade,
              feedback,
              submitted: true,
            }
          : a
      )
    );
  };

  const value = useMemo(
    () => ({
      assignments,
      addAssignment,
      submitAssignment,
      gradeAssignment,
      teacherName,
      setTeacherName,
      subject,
      setSubject,
    }),
    [assignments, teacherName, subject]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
