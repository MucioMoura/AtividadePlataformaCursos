import React, { useEffect, useState } from 'react';
import { cursoService, categoriaService, usuarioService } from '../../services/api';
import { Curso, Categoria, Usuario } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const emptyCurso: Curso = {
  titulo: '', descricao: '', idInstrutor: 0, idCategoria: 0,
  nivel: 'Iniciante', dataPublicacao: new Date().toISOString().split('T')[0],
  totalAulas: 0, totalHoras: 0
};

const nivelBadge: Record<string, string> = {
  'Iniciante': 'bg-success',
  'Intermediário': 'bg-warning text-dark',
  'Avançado': 'bg-danger',
};

const CursosPage: React.FC = () => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [instrutores, setInstrutores] = useState<Usuario[]>([]);
  const [form, setForm] = useState<Curso>(emptyCurso);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [filterCat, setFilterCat] = useState<number | ''>('');

  const load = async () => {
    const [c, cat, u] = await Promise.all([cursoService.getAll(), categoriaService.getAll(), usuarioService.getAll()]);
    setCursos(c); setCategorias(cat);
    setInstrutores(u.filter(x => x.role === 'instrutor' || x.role === 'admin'));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await cursoService.update(editing, form);
      else await cursoService.create(form);
      setForm(emptyCurso); setEditing(null);
      await load();
      (document.getElementById('closeCursoModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir este curso?')) { await cursoService.delete(id); load(); }
  };

  const getNomeCategoria = (id: number) => categorias.find(c => c.id === id)?.nome || '-';
  const getNomeInstrutor = (id: number) => instrutores.find(u => u.id === id)?.nomeCompleto || '-';

  const filtered = filterCat ? cursos.filter(c => c.idCategoria === Number(filterCat)) : cursos;

  return (
    <div>
      <PageHeader title="Cursos" subtitle="Gerencie o catálogo de cursos" icon="bi-book-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#cursoModal"
          onClick={() => { setForm(emptyCurso); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Novo Curso
        </button>
      </PageHeader>

      <div className="mb-3 d-flex gap-2 align-items-center">
        <label className="small fw-semibold text-muted">Filtrar por categoria:</label>
        <select className="form-select form-select-sm" style={{ width: 200 }} value={filterCat} onChange={e => setFilterCat(e.target.value ? Number(e.target.value) : '')}>
          <option value="">Todas</option>
          {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
        </select>
      </div>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  <th className="text-muted fw-semibold small px-4 py-3">CURSO</th>
                  <th className="text-muted fw-semibold small">CATEGORIA</th>
                  <th className="text-muted fw-semibold small">INSTRUTOR</th>
                  <th className="text-muted fw-semibold small">NÍVEL</th>
                  <th className="text-muted fw-semibold small">AULAS</th>
                  <th className="text-muted fw-semibold small">HORAS</th>
                  <th className="text-muted fw-semibold small">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id}>
                    <td className="px-4">
                      <div>
                        <p className="fw-semibold mb-0">{c.titulo}</p>
                        <small className="text-muted">{c.descricao.substring(0, 50)}...</small>
                      </div>
                    </td>
                    <td><span className="badge bg-light text-dark">{getNomeCategoria(c.idCategoria)}</span></td>
                    <td className="small text-muted">{getNomeInstrutor(c.idInstrutor)}</td>
                    <td><span className={`badge ${nivelBadge[c.nivel]}`}>{c.nivel}</span></td>
                    <td className="text-center">{c.totalAulas}</td>
                    <td className="text-center">{c.totalHoras}h</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" data-bs-toggle="modal" data-bs-target="#cursoModal" onClick={() => { setForm(c); setEditing(c.id!); }}>
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id!)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={7} className="text-center text-muted py-4">Nenhum curso encontrado</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="modal fade" id="cursoModal" tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Curso' : 'Novo Curso'}</h5>
              <button id="closeCursoModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold small">Título</label>
                    <input className="form-control" required value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold small">Descrição</label>
                    <textarea className="form-control" rows={2} value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })}></textarea>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Instrutor</label>
                    <select className="form-select" required value={form.idInstrutor} onChange={e => setForm({ ...form, idInstrutor: Number(e.target.value) })}>
                      <option value="">Selecione...</option>
                      {instrutores.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Categoria</label>
                    <select className="form-select" required value={form.idCategoria} onChange={e => setForm({ ...form, idCategoria: Number(e.target.value) })}>
                      <option value="">Selecione...</option>
                      {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Nível</label>
                    <select className="form-select" value={form.nivel} onChange={e => setForm({ ...form, nivel: e.target.value as any })}>
                      <option>Iniciante</option>
                      <option>Intermediário</option>
                      <option>Avançado</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Total de Aulas</label>
                    <input type="number" className="form-control" min={0} value={form.totalAulas} onChange={e => setForm({ ...form, totalAulas: Number(e.target.value) })} />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Total de Horas</label>
                    <input type="number" className="form-control" min={0} value={form.totalHoras} onChange={e => setForm({ ...form, totalHoras: Number(e.target.value) })} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Data de Publicação</label>
                    <input type="date" className="form-control" value={form.dataPublicacao} onChange={e => setForm({ ...form, dataPublicacao: e.target.value })} />
                  </div>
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

export default CursosPage;
