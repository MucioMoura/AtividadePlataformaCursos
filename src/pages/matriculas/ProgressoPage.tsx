import React, { useEffect, useState } from 'react';
import { progressoService, usuarioService, aulaService, moduloService, avaliacaoService } from '../../services/api';
import { ProgressoAula, Usuario, Aula, Modulo, Avaliacao } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const emptyProgresso: ProgressoAula = { idUsuario: 0, idAula: 0, dataConclusao: new Date().toISOString().split('T')[0], status: 'Concluído' };
const emptyAvaliacao: Avaliacao = { idUsuario: 0, idCurso: 0, nota: 5, comentario: '', dataAvaliacao: new Date().toISOString().split('T')[0] };

const ProgressoPage: React.FC = () => {
  const [progressos, setProgressos] = useState<ProgressoAula[]>([]);
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [formP, setFormP] = useState<ProgressoAula>(emptyProgresso);
  const [formA, setFormA] = useState<Avaliacao>(emptyAvaliacao);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'progresso' | 'avaliacoes'>('progresso');

  const load = async () => {
    const [p, av, u, a] = await Promise.all([progressoService.getAll(), avaliacaoService.getAll(), usuarioService.getAll(), aulaService.getAll()]);
    setProgressos(p); setAvaliacoes(av); setUsuarios(u); setAulas(a);
  };
  useEffect(() => { load(); }, []);

  const handleSubmitProgresso = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await progressoService.create(formP);
      setFormP(emptyProgresso);
      await load();
      (document.getElementById('closeProgressoModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleSubmitAvaliacao = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await avaliacaoService.create(formA);
      setFormA(emptyAvaliacao);
      await load();
      (document.getElementById('closeAvalModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const getNome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const getAula = (id: number) => aulas.find(a => a.id === id)?.titulo || '-';

  const renderStars = (nota: number) => Array.from({ length: 5 }, (_, i) => (
    <i key={i} className={`bi bi-star${i < nota ? '-fill' : ''}`} style={{ color: '#f77f00', fontSize: 12 }}></i>
  ));

  return (
    <div>
      <PageHeader title="Progresso & Avaliações" subtitle="Acompanhe o progresso dos alunos" icon="bi-bar-chart-fill">
        <div className="d-flex gap-2">
          <button className="btn btn-outline-danger btn-sm" data-bs-toggle="modal" data-bs-target="#progressoModal">
            <i className="bi bi-plus-lg me-1"></i>Registrar Progresso
          </button>
          <button className="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#avalModal">
            <i className="bi bi-star me-1"></i>Nova Avaliação
          </button>
        </div>
      </PageHeader>

      <ul className="nav nav-pills mb-4">
        <li className="nav-item">
          <button className={`nav-link ${tab === 'progresso' ? 'active' : ''}`}
            style={{ background: tab === 'progresso' ? '#e94560' : 'transparent', color: tab === 'progresso' ? '#fff' : '#555' }}
            onClick={() => setTab('progresso')}>
            <i className="bi bi-check-circle me-1"></i>Progresso de Aulas
          </button>
        </li>
        <li className="nav-item ms-2">
          <button className={`nav-link ${tab === 'avaliacoes' ? 'active' : ''}`}
            style={{ background: tab === 'avaliacoes' ? '#e94560' : 'transparent', color: tab === 'avaliacoes' ? '#fff' : '#555' }}
            onClick={() => setTab('avaliacoes')}>
            <i className="bi bi-star me-1"></i>Avaliações
          </button>
        </li>
      </ul>

      {tab === 'progresso' && (
        <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead style={{ background: '#f8f9fa' }}>
                  <tr>
                    <th className="px-4 py-3 text-muted fw-semibold small">ALUNO</th>
                    <th className="text-muted fw-semibold small">AULA</th>
                    <th className="text-muted fw-semibold small">DATA CONCLUSÃO</th>
                    <th className="text-muted fw-semibold small">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {progressos.map(p => (
                    <tr key={p.id}>
                      <td className="px-4 fw-semibold">{getNome(p.idUsuario)}</td>
                      <td className="text-muted small">{getAula(p.idAula)}</td>
                      <td className="text-muted small">{p.dataConclusao}</td>
                      <td><span className="badge bg-success">{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'avaliacoes' && (
        <div className="row g-3">
          {avaliacoes.map(av => (
            <div className="col-md-6" key={av.id}>
              <div className="card border-0 shadow-sm" style={{ borderRadius: 12 }}>
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="fw-semibold mb-1">{getNome(av.idUsuario)}</p>
                      <div className="mb-1">{renderStars(av.nota)}</div>
                      {av.comentario && <p className="text-muted small mb-0">"{av.comentario}"</p>}
                    </div>
                    <span className="text-muted small">{av.dataAvaliacao}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Progresso */}
      <div className="modal fade" id="progressoModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Registrar Progresso</h5>
              <button id="closeProgressoModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmitProgresso}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Aluno</label>
                  <select className="form-select" required value={formP.idUsuario} onChange={e => setFormP({ ...formP, idUsuario: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Aula</label>
                  <select className="form-select" required value={formP.idAula} onChange={e => setFormP({ ...formP, idAula: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {aulas.map(a => <option key={a.id} value={a.id}>{a.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data de Conclusão</label>
                  <input type="date" className="form-control" value={formP.dataConclusao} onChange={e => setFormP({ ...formP, dataConclusao: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>Registrar</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal Avaliacao */}
      <div className="modal fade" id="avalModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Nova Avaliação</h5>
              <button id="closeAvalModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmitAvaliacao}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Aluno</label>
                  <select className="form-select" required value={formA.idUsuario} onChange={e => setFormA({ ...formA, idUsuario: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Nota (1-5)</label>
                  <input type="range" className="form-range" min={1} max={5} value={formA.nota} onChange={e => setFormA({ ...formA, nota: Number(e.target.value) })} />
                  <div className="d-flex justify-content-between small text-muted"><span>1</span><span className="fw-bold" style={{ color: '#f77f00' }}>{formA.nota} ★</span><span>5</span></div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Comentário</label>
                  <textarea className="form-control" rows={3} value={formA.comentario || ''} onChange={e => setFormA({ ...formA, comentario: e.target.value })}></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data</label>
                  <input type="date" className="form-control" value={formA.dataAvaliacao} onChange={e => setFormA({ ...formA, dataAvaliacao: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>Salvar</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressoPage;
