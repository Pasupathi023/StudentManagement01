// App.js - Updated with Routing
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import StudentForm from "./StudentForm";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route - redirect to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected route - requires authentication */}
        <Route
          path="/form"
          element={
            <ProtectedRoute>
              <StudentForm />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;