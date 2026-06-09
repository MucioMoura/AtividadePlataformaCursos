import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon: string;
  children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, icon, children }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div className="d-flex align-items-center gap-3">
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: 'linear-gradient(135deg, #e94560, #c62a47)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(233,69,96,0.3)',
        }}>
          <i className={`bi ${icon} text-white`} style={{ fontSize: '1.4rem' }}></i>
        </div>
        <div>
          <h4 className="mb-0 fw-bold" style={{ color: '#1a1a2e' }}>{title}</h4>
          {subtitle && <p className="mb-0 text-muted small">{subtitle}</p>}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default PageHeader;
