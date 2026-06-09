import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', zIndex: 1030 }}>
      <div className="container-fluid px-4">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/dashboard">
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #e94560, #0f3460)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="bi bi-mortarboard-fill text-white" style={{ fontSize: 16 }}></i>
          </div>
          <span className="fw-bold" style={{ fontSize: '1.1rem', letterSpacing: '0.5px' }}>
            Edu<span style={{ color: '#e94560' }}>Platform</span>
          </span>
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          <span className="text-white-50 small">
            <i className="bi bi-circle-fill me-1" style={{ color: '#4caf50', fontSize: 8 }}></i>
            JSON Server Ativo
          </span>
          <div className="d-flex align-items-center gap-2">
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#e94560', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="bi bi-person-fill text-white" style={{ fontSize: 14 }}></i>
            </div>
            <span className="text-white-50 small">Admin</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
