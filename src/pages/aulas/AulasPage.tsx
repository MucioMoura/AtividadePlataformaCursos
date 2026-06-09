import React, { useEffect, useState } from 'react';
import { aulaService, moduloService, cursoService } from '../../services/api';
import { Aula, Modulo, Curso } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Aula = { idModulo: 0, titulo: '', tipoConteudo: 'Vídeo', urlConteudo: '', duracaoMinutos: 0, ordem: 1 };

const tipoIcons: Record<string, string> = { 'Vídeo': 'bi-play-circle-fill', 'Texto': 'bi-file-text-fill', 'Quiz': 'bi-question-circle-fill' };
const tipoColors: Record<string, string> = { 'Vídeo': '#e94560', 'Texto': '#4361ee', 'Quiz': '#f77f00' };

const AulasPage: React.FC = () => {
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [form, setForm] = useState<Aula>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [filterModulo, setFilterModulo] = useState<number | ''>('');

  const load = async () => {
    const [a, m, c] = await Promise.all([aulaService.getAll(), moduloService.getAll(), cursoService.getAll()]);
    setAulas(a); setModulos(m); setCursos(c);
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await aulaService.update(editing, form);
      else await aulaService.create(form);
      setForm(empty); setEditing(null);
      await load();
      (document.getElementById('closeAulaModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir aula?')) { await aulaService.delete(id); load(); }
  };

  const getModuloNome = (id: number) => modulos.find(m => m.id === id)?.titulo || '-';
  const filtered = filterModulo ? aulas.filter(a => a.idModulo === Number(filterModulo)) : aulas;

  return (
    <div>
      <PageHeader title="Aulas" subtitle="Gerencie as aulas de cada módulo" icon="bi-play-circle-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#aulaModal"
          onClick={() => { setForm(empty); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Nova Aula
        </button>
      </PageHeader>

      <div className="mb-3 d-flex gap-2 align-items-center">
        <label className="small fw-semibold text-muted">Filtrar por módulo:</label>
        <select className="form-select form-select-sm" style={{ width: 250 }} value={filterModulo} onChange={e => setFilterModulo(e.target.value ? Number(e.target.value) : '')}>
          <option value="">Todos</option>
          {modulos.map(m => <option key={m.id} value={m.id}>{m.titulo}</option>)}
        </select>
      </div>

      <div className="row g-3">
        {filtered.map(a => (
          <div className="col-md-6 col-lg-4" key={a.id}>
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 12 }}>
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className="d-flex align-items-center gap-2">
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: `${tipoColors[a.tipoConteudo]}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className={`bi ${tipoIcons[a.tipoConteudo]}`} style={{ color: tipoColors[a.tipoConteudo] }}></i>
                    </div>
                    <span className="badge" style={{ background: `${tipoColors[a.tipoConteudo]}15`, color: tipoColors[a.tipoConteudo], fontWeight: 600 }}>{a.tipoConteudo}</span>
                  </div>
                  <span className="badge rounded-pill bg-light text-muted">Ordem {a.ordem}</span>
                </div>
                <h6 className="fw-bold mb-1">{a.titulo}</h6>
                <p className="small text-muted mb-2">
                  <i className="bi bi-collection me-1"></i>{getModuloNome(a.idModulo)}
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="small text-muted"><i className="bi bi-clock me-1"></i>{a.duracaoMinutos} min</span>
                  <div>
                    <button className="btn btn-sm btn-outline-primary me-1" data-bs-toggle="modal" data-bs-target="#aulaModal" onClick={() => { setForm(a); setEditing(a.id!); }}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(a.id!)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-12 text-center text-muted py-5">
            <i className="bi bi-play-circle" style={{ fontSize: '3rem', opacity: 0.3 }}></i>
            <p className="mt-2">Nenhuma aula encontrada</p>
          </div>
        )}
      </div>

      <div className="modal fade" id="aulaModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Aula' : 'Nova Aula'}</h5>
              <button id="closeAulaModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Módulo</label>
                  <select className="form-select" required value={form.idModulo} onChange={e => setForm({ ...form, idModulo: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {modulos.map(m => <option key={m.id} value={m.id}>{m.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Título</label>
                  <input className="form-control" required value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} />
                </div>
                <div className="row g-3 mb-3">
                  <div className="col-6">
                    <label className="form-label fw-semibold small">Tipo de Conteúdo</label>
                    <select className="form-select" value={form.tipoConteudo} onChange={e => setForm({ ...form, tipoConteudo: e.target.value as any })}>
                      <option>Vídeo</option>
                      <option>Texto</option>
                      <option>Quiz</option>
                    </select>
                  </div>
                  <div className="col-3">
                    <label className="form-label fw-semibold small">Duração (min)</label>
                    <input type="number" className="form-control" min={0} value={form.duracaoMinutos} onChange={e => setForm({ ...form, duracaoMinutos: Number(e.target.value) })} />
                  </div>
                  <div className="col-3">
                    <label className="form-label fw-semibold small">Ordem</label>
                    <input type="number" className="form-control" min={1} value={form.ordem} onChange={e => setForm({ ...form, ordem: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">URL do Conteúdo</label>
                  <input type="url" className="form-control" placeholder="https://" value={form.urlConteudo} onChange={e => setForm({ ...form, urlConteudo: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm me-1"></span> : <i className="bi bi-check-lg me-1"></i>}
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AulasPage;
