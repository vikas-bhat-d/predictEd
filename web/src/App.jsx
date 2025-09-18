import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import Student from "./components/Teacher/Student";
import ClassRooms from "./components/Teacher/ClassRooms";
import ClassroomDashboard from "./components/Teacher/ClassroomDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/students" element={<Student/>} />
        <Route path="/teacher/classrooms" element={<ClassRooms/>} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/parent/dashboard" element={<ParentDashboard />} />
        <Route path="/teacher/classrooms/dashboard" element={<ClassroomDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
