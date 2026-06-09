import React, { useEffect, useState } from 'react';
import { certificadoService, usuarioService, cursoService, trilhaService } from '../../services/api';
import { Certificado, Usuario, Curso, Trilha } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Certificado = { idUsuario: 0, idCurso: 0, idTrilha: null, codigoVerificacao: '', dataEmissao: new Date().toISOString().split('T')[0] };

const gerarCodigo = () => `CERT-${Date.now().toString(36).toUpperCase()}`;

const CertificadosPage: React.FC = () => {
  const [certs, setCerts] = useState<Certificado[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [trilhas, setTrilhas] = useState<Trilha[]>([]);
  const [form, setForm] = useState<Certificado>({ ...empty, codigoVerificacao: gerarCodigo() });
  const [loading, setLoading] = useState(false);
  const [viewCert, setViewCert] = useState<Certificado | null>(null);

  const load = async () => {
    const [c, u, cur, t] = await Promise.all([certificadoService.getAll(), usuarioService.getAll(), cursoService.getAll(), trilhaService.getAll()]);
    setCerts(c); setUsuarios(u); setCursos(cur); setTrilhas(t);
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await certificadoService.create({ ...form, codigoVerificacao: gerarCodigo() });
      setForm({ ...empty, codigoVerificacao: gerarCodigo() });
      await load();
      (document.getElementById('closeCertModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Revogar certificado?')) { await certificadoService.delete(id); load(); }
  };

  const getNome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const getCurso = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';

  return (
    <div>
      <PageHeader title="Certificados" subtitle="Emita e gerencie certificados de conclusão" icon="bi-award-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#certModal">
          <i className="bi bi-plus-lg me-1"></i>Emitir Certificado
        </button>
      </PageHeader>

      <div className="row g-3">
        {certs.map(cert => (
          <div className="col-md-6 col-lg-4" key={cert.id}>
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16, background: 'linear-gradient(135deg, #fff 0%, #fff8f9 100%)' }}>
              <div className="card-body p-4 text-center">
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #f77f00, #e94560)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <i className="bi bi-award-fill text-white" style={{ fontSize: '1.5rem' }}></i>
                </div>
                <h6 className="fw-bold mb-1">{getNome(cert.idUsuario)}</h6>
                <p className="small text-muted mb-2">{getCurso(cert.idCurso)}</p>
                <div className="badge bg-light text-muted small mb-3" style={{ fontFamily: 'monospace', letterSpacing: 1 }}>
                  {cert.codigoVerificacao}
                </div>
                <p className="small text-muted mb-3"><i className="bi bi-calendar me-1"></i>{cert.dataEmissao}</p>
                <div className="d-flex gap-2 justify-content-center">
                  <button className="btn btn-sm btn-outline-warning" onClick={() => setViewCert(cert)} data-bs-toggle="modal" data-bs-target="#viewCertModal">
                    <i className="bi bi-eye me-1"></i>Visualizar
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(cert.id!)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {certs.length === 0 && (
          <div className="col-12 text-center py-5 text-muted">
            <i className="bi bi-award" style={{ fontSize: '3rem', opacity: 0.3 }}></i>
            <p className="mt-2">Nenhum certificado emitido</p>
          </div>
        )}
      </div>

      {/* Emitir Modal */}
      <div className="modal fade" id="certModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Emitir Certificado</h5>
              <button id="closeCertModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Aluno</label>
                  <select className="form-select" required value={form.idUsuario} onChange={e => setForm({ ...form, idUsuario: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Curso</label>
                  <select className="form-select" required value={form.idCurso} onChange={e => setForm({ ...form, idCurso: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Trilha (opcional)</label>
                  <select className="form-select" value={form.idTrilha || ''} onChange={e => setForm({ ...form, idTrilha: e.target.value ? Number(e.target.value) : null })}>
                    <option value="">Nenhuma</option>
                    {trilhas.map(t => <option key={t.id} value={t.id}>{t.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data de Emissão</label>
                  <input type="date" className="form-control" value={form.dataEmissao} onChange={e => setForm({ ...form, dataEmissao: e.target.value })} />
                </div>
                <div className="alert alert-light border small">
                  <i className="bi bi-info-circle me-2 text-primary"></i>
                  Código gerado automaticamente: <strong style={{ fontFamily: 'monospace' }}>{form.codigoVerificacao}</strong>
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>
                  <i className="bi bi-award me-1"></i>Emitir
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* View Certificate Modal */}
      {viewCert && (
        <div className="modal fade" id="viewCertModal" tabIndex={-1}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 shadow" style={{ background: 'transparent' }}>
              <div className="modal-body p-0">
                <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', borderRadius: 16, padding: '40px', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: -30, right: -30, width: 200, height: 200, borderRadius: '50%', background: 'rgba(233,69,96,0.1)' }}></div>
                  <div style={{ position: 'absolute', bottom: -50, left: -50, width: 250, height: 250, borderRadius: '50%', background: 'rgba(67,97,238,0.1)' }}></div>
                  <div className="text-center position-relative">
                    <p className="text-white-50 small mb-1 text-uppercase" style={{ letterSpacing: 3 }}>EduPlatform</p>
                    <h2 className="text-white fw-bold mb-1">Certificado de Conclusão</h2>
                    <p className="text-white-50 mb-4">Este certificado é concedido a</p>
                    <h3 className="fw-bold mb-1" style={{ color: '#e94560' }}>{getNome(viewCert.idUsuario)}</h3>
                    <p className="text-white-50 mb-3">pela conclusão do curso</p>
                    <h4 className="text-white fw-bold mb-4">{getCurso(viewCert.idCurso)}</h4>
                    <div className="d-flex justify-content-center gap-4 mb-4">
                      <div>
                        <p className="text-white-50 small mb-0">Data de Emissão</p>
                        <p className="text-white fw-semibold">{viewCert.dataEmissao}</p>
                      </div>
                      <div>
                        <p className="text-white-50 small mb-0">Código de Verificação</p>
                        <p className="fw-semibold" style={{ color: '#4caf50', fontFamily: 'monospace' }}>{viewCert.codigoVerificacao}</p>
                      </div>
                    </div>
                    <button className="btn btn-sm btn-outline-light" data-bs-dismiss="modal">Fechar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificadosPage;
