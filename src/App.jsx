import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "./layouts/MainLayout";

import StudentLogin from "./pages/StudentLogin";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherDashboard from "./pages/TeacherDashboard";
import AddQuestion from "./pages/AddQuestion";
import ViewQuestions from "./pages/ViewQuestions";
import GenerateExam from "./pages/GenerateExam";
import StudentDashboard from "./pages/StudentDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Layout> {/* NOW inside Router → useLocation works */}
        <Routes>
          <Route path="/" element={<Navigate to="/student-login" replace />} />

          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/teacher-login" element={<TeacherLogin />} />

          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/teacher/add-question" element={<AddQuestion />} />
          <Route path="/teacher/view-questions" element={<ViewQuestions />} />
          <Route path="/teacher/generate-exam" element={<GenerateExam />} />

          <Route path="/student/dashboard" element={<StudentDashboard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
