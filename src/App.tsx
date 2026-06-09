import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import UsuariosPage from './pages/usuarios/UsuariosPage';
import CategoriasPage from './pages/cursos/CategoriasPage';
import CursosPage from './pages/cursos/CursosPage';
import ModulosPage from './pages/modulos/ModulosPage';
import AulasPage from './pages/aulas/AulasPage';
import MatriculasPage from './pages/matriculas/MatriculasPage';
import TrilhasPage from './pages/trilhas/TrilhasPage';
import CertificadosPage from './pages/certificados/CertificadosPage';
import PlanosPage from './pages/planos/PlanosPage';
import FinanceiroPage from './pages/financeiro/FinanceiroPage';
import ProgressoPage from './pages/matriculas/ProgressoPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="d-flex flex-column" style={{ minHeight: '100vh', background: '#f0f2f5' }}>
        <Navbar />
        <div className="d-flex flex-grow-1">
          <Sidebar />
          <main className="flex-grow-1 p-4" style={{ marginLeft: '240px', marginTop: '56px' }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/usuarios" element={<UsuariosPage />} />
              <Route path="/categorias" element={<CategoriasPage />} />
              <Route path="/cursos" element={<CursosPage />} />
              <Route path="/modulos" element={<ModulosPage />} />
              <Route path="/aulas" element={<AulasPage />} />
              <Route path="/matriculas" element={<MatriculasPage />} />
              <Route path="/progresso" element={<ProgressoPage />} />
              <Route path="/trilhas" element={<TrilhasPage />} />
              <Route path="/certificados" element={<CertificadosPage />} />
              <Route path="/planos" element={<PlanosPage />} />
              <Route path="/financeiro" element={<FinanceiroPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
