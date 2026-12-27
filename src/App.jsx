import { Routes, Route } from "react-router-dom";
import HomePage from "./Components/Pages/HomePage";
import { HashRouter } from "react-router-dom";
import { DetailsPage } from "./Components/Pages/DetailsPage";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToSection() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;

        const id = decodeURIComponent(location.hash.slice(1));

        requestAnimationFrame(() => {
            document.getElementById(id)?.scrollIntoView();
        });
    }, [location]);

    return null;
}

function App() {
  
  return (
    <HashRouter>
      <ScrollToSection />
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/projects/:id" element={<DetailsPage/>} />
      </Routes>
    </HashRouter>
  );
}

export default App;
