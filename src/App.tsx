import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./auth/LandingPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        /Auth routes
        <Route path="/" element={<Landing />} />
      


      </Routes>
    </BrowserRouter>
  );
}

export default App;