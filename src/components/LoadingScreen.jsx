import React, { useEffect, useState } from "react";

function LoadingScreen({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h2>Launching Experience...</h2>
      </div>
    );
  }

  return children;
}

export default LoadingScreen;use assignmentDB
db.students.deleteMany({})