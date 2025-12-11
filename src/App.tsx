import { Routes, Route, Link } from 'react-router-dom'
import BooksPage from './pages/BooksPage'
import LoansPage from './pages/LoansPage'
// informational pages removed to keep UI minimal for exam

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <nav className="navbar">
          <div className="navbar-brand">📚 <span>Biblioteca</span></div>
          <div className="navbar-menu">
            <Link to="/" className="navbar-item">Libros</Link>
            <Link to="/loans" className="navbar-item">Préstamos</Link>
          </div>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<BooksPage />} />
          <Route path="/loans" element={<LoansPage />} />
        </Routes>
      </main>

      <footer className="site-footer">© {new Date().getFullYear()} Biblioteca - Proyecto DSW1</footer>
    </div>
  )
}
