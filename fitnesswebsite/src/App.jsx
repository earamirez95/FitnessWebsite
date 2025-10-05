import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigationbar from "./components/navbar";
import HomePage from "./pages/home";
import Calendar from "./pages/calendar";
import WorkoutLog from "./pages/workoutlog";
import Progress from "./pages/progress";
import Pictures from "./pages/pictures";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
    return (
        <Router>
            <Navigationbar />
            <div className="container mt-3">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/workoutlog" element={<WorkoutLog />} />
                    <Route path="/progress" element={<Progress />} />
                    <Route path="/pictures" element={<Pictures />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
