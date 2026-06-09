import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarItem {
  to: string;
  icon: string;
  label: string;
  section?: string;
}

const items: SidebarItem[] = [
  { to: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard', section: 'Geral' },
  { to: '/usuarios', icon: 'bi-people-fill', label: 'Usuários' },
  { to: '/categorias', icon: 'bi-tags-fill', label: 'Categorias', section: 'Acadêmico' },
  { to: '/cursos', icon: 'bi-book-fill', label: 'Cursos' },
  { to: '/modulos', icon: 'bi-collection-fill', label: 'Módulos' },
  { to: '/aulas', icon: 'bi-play-circle-fill', label: 'Aulas' },
  { to: '/matriculas', icon: 'bi-person-check-fill', label: 'Matrículas', section: 'Interação' },
  { to: '/progresso', icon: 'bi-bar-chart-fill', label: 'Progresso' },
  { to: '/trilhas', icon: 'bi-signpost-split-fill', label: 'Trilhas', section: 'Curadoria' },
  { to: '/certificados', icon: 'bi-award-fill', label: 'Certificados' },
  { to: '/planos', icon: 'bi-credit-card-fill', label: 'Planos', section: 'Financeiro' },
  { to: '/financeiro', icon: 'bi-cash-stack', label: 'Assinaturas/Pagamentos' },
];

const Sidebar: React.FC = () => {
  return (
    <aside
      className="position-fixed d-flex flex-column"
      style={{
        top: 56, left: 0, width: 240, height: 'calc(100vh - 56px)',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        overflowY: 'auto', zIndex: 1020, paddingBottom: 20,
      }}
    >
      <nav className="py-2">
        {items.map((item, idx) => (
          <React.Fragment key={item.to}>
            {item.section && (
              <div className="px-3 pt-3 pb-1">
                <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#e94560', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                  {item.section}
                </span>
              </div>
            )}
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `d-flex align-items-center gap-3 px-3 py-2 text-decoration-none transition-all ${
                  isActive ? 'active-sidebar-item' : 'sidebar-item'
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                background: isActive ? 'rgba(233,69,96,0.2)' : 'transparent',
                borderLeft: isActive ? '3px solid #e94560' : '3px solid transparent',
                fontSize: '0.875rem',
                transition: 'all 0.2s',
              })}
            >
              <i className={`bi ${item.icon}`} style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}></i>
              <span>{item.label}</span>
            </NavLink>
          </React.Fragment>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
