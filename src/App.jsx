
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./App.css";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Diary = lazy(() => import("./pages/Diary"));
const Products = lazy(() => import("./pages/Products"));
const Profile = lazy(() => import("./pages/Profile"));

function App() {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="main-content">
        <Suspense fallback={<p>Ładowanie strony...</p>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/diary" element={<Diary />} />
            <Route path="/products" element={<Products />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
