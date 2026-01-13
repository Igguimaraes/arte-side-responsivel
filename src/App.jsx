import { Route, Routes, useLocation } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import "./App.css";
import Home from "./pages/Home";
import Gallerry from "./pages/Gallerry";
import Project from "./pages/Project";
import About from "./pages/About";
import Contact from "./pages/Contact";
function App() {
  const location = useLocation();
  return (
    <Routes>
      <Route
        location={location}
        key={location.pathname}
        element={<MainLayout />}
      >
        <Route path="/" element={<Home />} />
        <Route path="gallery" element={<Gallerry />} />
        <Route path="project/:id" element={<Project />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
