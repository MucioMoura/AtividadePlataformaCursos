import React, { useEffect, useState } from 'react';
import { moduloService, cursoService } from '../../services/api';
import { Modulo, Curso } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Modulo = { idCurso: 0, titulo: '', ordem: 1 };

const ModulosPage: React.FC = () => {
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [form, setForm] = useState<Modulo>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [filterCurso, setFilterCurso] = useState<number | ''>('');

  const load = async () => {
    const [m, c] = await Promise.all([moduloService.getAll(), cursoService.getAll()]);
    setModulos(m); setCursos(c);
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await moduloService.update(editing, form);
      else await moduloService.create(form);
      setForm(empty); setEditing(null);
      await load();
      (document.getElementById('closeModuloModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir módulo?')) { await moduloService.delete(id); load(); }
  };

  const getCursoNome = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';
  const filtered = filterCurso ? modulos.filter(m => m.idCurso === Number(filterCurso)) : modulos;

  return (
    <div>
      <PageHeader title="Módulos" subtitle="Estruture os módulos dos cursos" icon="bi-collection-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#moduloModal"
          onClick={() => { setForm(empty); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Novo Módulo
        </button>
      </PageHeader>

      <div className="mb-3 d-flex gap-2 align-items-center">
        <label className="small fw-semibold text-muted">Filtrar por curso:</label>
        <select className="form-select form-select-sm" style={{ width: 250 }} value={filterCurso} onChange={e => setFilterCurso(e.target.value ? Number(e.target.value) : '')}>
          <option value="">Todos</option>
          {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select>
      </div>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  <th className="px-4 py-3 text-muted fw-semibold small">#</th>
                  <th className="text-muted fw-semibold small">TÍTULO</th>
                  <th className="text-muted fw-semibold small">CURSO</th>
                  <th className="text-muted fw-semibold small">ORDEM</th>
                  <th className="text-muted fw-semibold small">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(m => (
                  <tr key={m.id}>
                    <td className="px-4"><span className="badge bg-light text-dark">#{m.id}</span></td>
                    <td className="fw-semibold">{m.titulo}</td>
                    <td><span className="badge bg-primary bg-opacity-10 text-primary">{getCursoNome(m.idCurso)}</span></td>
                    <td>
                      <span className="badge rounded-pill" style={{ background: '#e94560', color: '#fff' }}>
                        <i className="bi bi-sort-numeric-up me-1"></i>{m.ordem}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" data-bs-toggle="modal" data-bs-target="#moduloModal" onClick={() => { setForm(m); setEditing(m.id!); }}>
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(m.id!)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={5} className="text-center text-muted py-4">Nenhum módulo encontrado</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="modal fade" id="moduloModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Módulo' : 'Novo Módulo'}</h5>
              <button id="closeModuloModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Curso</label>
                  <select className="form-select" required value={form.idCurso} onChange={e => setForm({ ...form, idCurso: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Título do Módulo</label>
                  <input className="form-control" required value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Ordem</label>
                  <input type="number" className="form-control" min={1} required value={form.ordem} onChange={e => setForm({ ...form, ordem: Number(e.target.value) })} />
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

export default ModulosPage;
