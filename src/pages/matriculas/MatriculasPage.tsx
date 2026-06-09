import React, { useEffect, useState } from 'react';
import { matriculaService, usuarioService, cursoService } from '../../services/api';
import { Matricula, Usuario, Curso } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Matricula = { idUsuario: 0, idCurso: 0, dataMatricula: new Date().toISOString().split('T')[0], dataConclusao: null };

const MatriculasPage: React.FC = () => {
  const [items, setItems] = useState<Matricula[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [form, setForm] = useState<Matricula>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const [m, u, c] = await Promise.all([matriculaService.getAll(), usuarioService.getAll(), cursoService.getAll()]);
    setItems(m); setUsuarios(u); setCursos(c);
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await matriculaService.update(editing, form);
      else await matriculaService.create(form);
      setForm(empty); setEditing(null);
      await load();
      (document.getElementById('closeMatModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Cancelar matrícula?')) { await matriculaService.delete(id); load(); }
  };

  const getNomeUsuario = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const getNomeCurso = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';

  return (
    <div>
      <PageHeader title="Matrículas" subtitle="Gerencie as matrículas dos alunos" icon="bi-person-check-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#matModal"
          onClick={() => { setForm(empty); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Nova Matrícula
        </button>
      </PageHeader>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  <th className="px-4 py-3 text-muted fw-semibold small">ID</th>
                  <th className="text-muted fw-semibold small">ALUNO</th>
                  <th className="text-muted fw-semibold small">CURSO</th>
                  <th className="text-muted fw-semibold small">DATA MATRÍCULA</th>
                  <th className="text-muted fw-semibold small">CONCLUSÃO</th>
                  <th className="text-muted fw-semibold small">STATUS</th>
                  <th className="text-muted fw-semibold small">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {items.map(m => (
                  <tr key={m.id}>
                    <td className="px-4"><span className="badge bg-light text-dark">#{m.id}</span></td>
                    <td className="fw-semibold">{getNomeUsuario(m.idUsuario)}</td>
                    <td><span className="badge bg-primary bg-opacity-10 text-primary">{getNomeCurso(m.idCurso)}</span></td>
                    <td className="text-muted small">{m.dataMatricula}</td>
                    <td className="text-muted small">{m.dataConclusao || '-'}</td>
                    <td>
                      <span className={`badge ${m.dataConclusao ? 'bg-success' : 'bg-warning text-dark'}`}>
                        {m.dataConclusao ? 'Concluído' : 'Em Andamento'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" data-bs-toggle="modal" data-bs-target="#matModal" onClick={() => { setForm(m); setEditing(m.id!); }}>
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(m.id!)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && <tr><td colSpan={7} className="text-center text-muted py-4">Nenhuma matrícula</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="modal fade" id="matModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Matrícula' : 'Nova Matrícula'}</h5>
              <button id="closeMatModal" className="btn-close" data-bs-dismiss="modal"></button>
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
                  <label className="form-label fw-semibold small">Data de Matrícula</label>
                  <input type="date" className="form-control" required value={form.dataMatricula} onChange={e => setForm({ ...form, dataMatricula: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data de Conclusão (opcional)</label>
                  <input type="date" className="form-control" value={form.dataConclusao || ''} onChange={e => setForm({ ...form, dataConclusao: e.target.value || null })} />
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

export default MatriculasPage;
