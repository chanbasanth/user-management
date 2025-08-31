import { Link, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import UserDetail from './pages/UserDetail';
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className = "heading">
        <svg className = "image" xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
           <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 
             2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 
             2c-2.33 0-7 1.17-7 3.5V20h14v-3.5C15 14.17 
             10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 
             1.16.84 1.97 1.97 1.97 3.45V20h6v-3.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
        <Link className="brand" to="/"> User Management</Link>
        </div>
        <nav className="nav">
         <Link to="/" className="nav-link">Home</Link>
        </nav>

      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="*" element={<div>404 — Not Found</div>} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>channubasanth@gmail.com</p>
      </footer>
    </div>
  );
}
