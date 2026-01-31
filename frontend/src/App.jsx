import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Library from "./pages/Library";
import SearchPage from "./pages/SearchPage";
import Catalog from "./pages/Catalog";
import News from "./pages/News";
import NavBar from "./components/NavBar";
import { AnimeProvider } from "./context/AnimeContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider } from "./context/AuthContext";
import "./css/App.css";
function App() {
  return (
    <AnimeProvider>
      <AuthProvider>  
        <Router>
          <NavBar />
          <main className="main-content p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/library" element={<Library />} />
              <Route path="/news" element={<News />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>
        </Router>
      </AuthProvider>
    </AnimeProvider>
  );
}

export default App;
