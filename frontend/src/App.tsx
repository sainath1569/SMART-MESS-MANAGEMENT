import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./auth/LandingPage";
import AdminLanding from "./components/admin/AdminLanding";
import StudentLanding from "./components/student/StudentLanding";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        /Auth routes
        <Route path="/" element={<Landing />} />
        /Admin routes
        <Route path="/admin" element={<AdminLanding />} />
        /Student routes
        <Route path="/student" element={<StudentLanding />} />  
        
      


      </Routes>
    </BrowserRouter>
  );
}

export default App;