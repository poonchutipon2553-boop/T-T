import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <NavLink to="/" className="navbar-brand fw-bold">
            📖 Library Management
          </NavLink>
          <div className="navbar-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active fw-bold" : "")
              }
            >
              หน้าแรก
            </NavLink>
            <NavLink
              to="/books"
              className={({ isActive }) =>
                "nav-link" + (isActive ? " active fw-bold" : "")
              }
            >
              รายการหนังสือ
            </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
