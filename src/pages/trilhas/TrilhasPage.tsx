import React, { useEffect, useState } from 'react';
import { trilhaService, trilhaCursoService, categoriaService, cursoService } from '../../services/api';
import { Trilha, TrilhaCurso, Categoria, Curso } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Trilha = { titulo: '', descricao: '', idCategoria: 0 };

const TrilhasPage: React.FC = () => {
  const [trilhas, setTrilhas] = useState<Trilha[]>([]);
  const [trilhasCursos, setTrilhasCursos] = useState<TrilhaCurso[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [form, setForm] = useState<Trilha>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedTrilha, setSelectedTrilha] = useState<number | null>(null);
  const [addCurso, setAddCurso] = useState<{ idCurso: number; ordem: number }>({ idCurso: 0, ordem: 1 });

  const load = async () => {
    const [t, tc, cat, c] = await Promise.all([trilhaService.getAll(), trilhaCursoService.getAll(), categoriaService.getAll(), cursoService.getAll()]);
    setTrilhas(t); setTrilhasCursos(tc); setCategorias(cat); setCursos(c);
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await trilhaService.update(editing, form);
      else await trilhaService.create(form);
      setForm(empty); setEditing(null);
      await load();
      (document.getElementById('closeTrilhaModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir trilha?')) { await trilhaService.delete(id); load(); }
  };

  const handleAddCursoToTrilha = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrilha || !addCurso.idCurso) return;
    await trilhaCursoService.create({ idTrilha: selectedTrilha, idCurso: addCurso.idCurso, ordem: addCurso.ordem });
    setAddCurso({ idCurso: 0, ordem: 1 });
    load();
  };

  const getCursosOfTrilha = (idTrilha: number) =>
    trilhasCursos.filter(tc => tc.idTrilha === idTrilha).sort((a, b) => a.ordem - b.ordem);

  const getCursoNome = (id: number) => cursos.find(c => c.id === id)?.titulo || '-';
  const getCatNome = (id: number) => categorias.find(c => c.id === id)?.nome || '-';

  return (
    <div>
      <PageHeader title="Trilhas de Conhecimento" subtitle="Organize sequências de cursos em trilhas" icon="bi-signpost-split-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#trilhaModal"
          onClick={() => { setForm(empty); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Nova Trilha
        </button>
      </PageHeader>

      <div className="row g-4">
        {trilhas.map(t => {
          const cursosNaTrilha = getCursosOfTrilha(t.id!);
          return (
            <div className="col-md-6" key={t.id}>
              <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <span className="badge bg-primary bg-opacity-10 text-primary small mb-2">{getCatNome(t.idCategoria)}</span>
                      <h5 className="fw-bold mb-1">{t.titulo}</h5>
                      <p className="text-muted small mb-0">{t.descricao}</p>
                    </div>
                    <div className="d-flex gap-1">
                      <button className="btn btn-sm btn-outline-primary" data-bs-toggle="modal" data-bs-target="#trilhaModal"
                        onClick={() => { setForm(t); setEditing(t.id!); }}>
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(t.id!)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>

                  <div className="border-top pt-3">
                    <p className="small fw-semibold text-muted mb-2">CURSOS NA TRILHA ({cursosNaTrilha.length})</p>
                    {cursosNaTrilha.length > 0 ? (
                      <ol className="list-unstyled mb-2">
                        {cursosNaTrilha.map((tc, i) => (
                          <li key={tc.id} className="d-flex align-items-center gap-2 mb-1">
                            <span className="badge rounded-pill" style={{ background: '#e94560', color: '#fff', minWidth: 24 }}>{i + 1}</span>
                            <span className="small">{getCursoNome(tc.idCurso)}</span>
                          </li>
                        ))}
                      </ol>
                    ) : <p className="text-muted small">Nenhum curso adicionado</p>}

                    <form onSubmit={handleAddCursoToTrilha} className="d-flex gap-2 mt-2">
                      <select className="form-select form-select-sm" value={addCurso.idCurso}
                        onChange={e => { setSelectedTrilha(t.id!); setAddCurso({ ...addCurso, idCurso: Number(e.target.value) }); }}>
                        <option value="">+ Adicionar curso</option>
                        {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
                      </select>
                      <button type="submit" className="btn btn-sm btn-danger" onClick={() => setSelectedTrilha(t.id!)}>
                        <i className="bi bi-plus-lg"></i>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {trilhas.length === 0 && (
          <div className="col-12 text-center py-5 text-muted">
            <i className="bi bi-signpost-split" style={{ fontSize: '3rem', opacity: 0.3 }}></i>
            <p className="mt-2">Nenhuma trilha cadastrada</p>
          </div>
        )}
      </div>

      <div className="modal fade" id="trilhaModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Trilha' : 'Nova Trilha'}</h5>
              <button id="closeTrilhaModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Título</label>
                  <input className="form-control" required value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Descrição</label>
                  <textarea className="form-control" rows={3} value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })}></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Categoria</label>
                  <select className="form-select" required value={form.idCategoria} onChange={e => setForm({ ...form, idCategoria: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                  </select>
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

export default TrilhasPage;
