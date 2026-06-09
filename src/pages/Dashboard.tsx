import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usuarioService, cursoService, matriculaService, certificadoService, categoriaService, planoService } from '../services/api';

const StatCard: React.FC<{ title: string; value: number; icon: string; color: string; to: string }> = ({ title, value, icon, color, to }) => (
  <Link to={to} className="text-decoration-none col-md-4 col-lg-2">
    <div className="card border-0 h-100 shadow-sm" style={{ borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s', background: '#fff' }}
      onMouseOver={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
      onMouseOut={e => (e.currentTarget.style.transform = 'none')}
    >
      <div className="card-body p-3">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <p className="text-muted small mb-1">{title}</p>
            <h3 className="fw-bold mb-0" style={{ color: '#1a1a2e' }}>{value}</h3>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className={`bi ${icon}`} style={{ fontSize: '1.2rem', color }}></i>
          </div>
        </div>
      </div>
      <div style={{ height: 4, background: color }}></div>
    </div>
  </Link>
);

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ usuarios: 0, cursos: 0, matriculas: 0, certificados: 0, categorias: 0, planos: 0 });

  useEffect(() => {
    Promise.all([
      usuarioService.getAll(),
      cursoService.getAll(),
      matriculaService.getAll(),
      certificadoService.getAll(),
      categoriaService.getAll(),
      planoService.getAll(),
    ]).then(([u, c, m, cert, cat, p]) => {
      setStats({ usuarios: u.length, cursos: c.length, matriculas: m.length, certificados: cert.length, categorias: cat.length, planos: p.length });
    });
  }, []);

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1" style={{ color: '#1a1a2e' }}>
          <i className="bi bi-speedometer2 me-2" style={{ color: '#e94560' }}></i>Dashboard
        </h4>
        <p className="text-muted small">Visão geral da plataforma de cursos</p>
      </div>

      <div className="row g-3 mb-4">
        <StatCard title="Usuários" value={stats.usuarios} icon="bi-people-fill" color="#4361ee" to="/usuarios" />
        <StatCard title="Cursos" value={stats.cursos} icon="bi-book-fill" color="#e94560" to="/cursos" />
        <StatCard title="Matrículas" value={stats.matriculas} icon="bi-person-check-fill" color="#f77f00" to="/matriculas" />
        <StatCard title="Certificados" value={stats.certificados} icon="bi-award-fill" color="#4caf50" to="/certificados" />
        <StatCard title="Categorias" value={stats.categorias} icon="bi-tags-fill" color="#9b59b6" to="/categorias" />
        <StatCard title="Planos" value={stats.planos} icon="bi-credit-card-fill" color="#1abc9c" to="/planos" />
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3" style={{ color: '#1a1a2e' }}>
                <i className="bi bi-grid-fill me-2" style={{ color: '#e94560' }}></i>Acesso Rápido
              </h6>
              <div className="row g-2">
                {[
                  { to: '/cursos', icon: 'bi-book-fill', label: 'Novo Curso', color: '#e94560' },
                  { to: '/usuarios', icon: 'bi-person-plus-fill', label: 'Novo Usuário', color: '#4361ee' },
                  { to: '/matriculas', icon: 'bi-person-check-fill', label: 'Nova Matrícula', color: '#f77f00' },
                  { to: '/trilhas', icon: 'bi-signpost-split-fill', label: 'Nova Trilha', color: '#4caf50' },
                  { to: '/planos', icon: 'bi-credit-card-fill', label: 'Novo Plano', color: '#1abc9c' },
                  { to: '/certificados', icon: 'bi-award-fill', label: 'Certificados', color: '#9b59b6' },
                ].map(item => (
                  <div className="col-4" key={item.to}>
                    <Link to={item.to} className="text-decoration-none">
                      <div className="text-center py-3 rounded-3" style={{ background: `${item.color}10`, cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseOver={e => { e.currentTarget.style.background = `${item.color}25`; }}
                        onMouseOut={e => { e.currentTarget.style.background = `${item.color}10`; }}
                      >
                        <i className={`bi ${item.icon} d-block mb-1`} style={{ fontSize: '1.3rem', color: item.color }}></i>
                        <small style={{ color: '#555', fontSize: '0.72rem' }}>{item.label}</small>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16 }}>
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3" style={{ color: '#1a1a2e' }}>
                <i className="bi bi-info-circle-fill me-2" style={{ color: '#e94560' }}></i>Sobre o Projeto
              </h6>
              <ul className="list-unstyled mb-0">
                {[
                  { icon: 'bi-check-circle-fill', color: '#4caf50', text: 'React + TypeScript' },
                  { icon: 'bi-check-circle-fill', color: '#4caf50', text: 'Bootstrap 5 (componentes)' },
                  { icon: 'bi-check-circle-fill', color: '#4caf50', text: 'React Router v6 (roteamento)' },
                  { icon: 'bi-check-circle-fill', color: '#4caf50', text: 'JSON Server (API REST)' },
                  { icon: 'bi-check-circle-fill', color: '#4caf50', text: 'Axios (consumo da API)' },
                  { icon: 'bi-check-circle-fill', color: '#4caf50', text: 'Models, Services, Pages, Components' },
                ].map((item, i) => (
                  <li key={i} className="d-flex align-items-center gap-2 mb-2">
                    <i className={`bi ${item.icon}`} style={{ color: item.color }}></i>
                    <span className="small text-muted">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
