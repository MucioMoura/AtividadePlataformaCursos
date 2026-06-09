import React, { useEffect, useState } from 'react';
import { categoriaService } from '../../services/api';
import { Categoria } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Categoria = { nome: '', descricao: '' };

const CategoriasPage: React.FC = () => {
  const [items, setItems] = useState<Categoria[]>([]);
  const [form, setForm] = useState<Categoria>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const load = () => categoriaService.getAll().then(setItems);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await categoriaService.update(editing, form);
      else await categoriaService.create(form);
      setForm(empty); setEditing(null);
      await load();
      (document.getElementById('closeCatModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir categoria?')) { await categoriaService.delete(id); load(); }
  };

  const colors = ['#e94560', '#4361ee', '#f77f00', '#4caf50', '#9b59b6', '#1abc9c'];

  return (
    <div>
      <PageHeader title="Categorias" subtitle="Organize os cursos por categoria" icon="bi-tags-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#catModal"
          onClick={() => { setForm(empty); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Nova Categoria
        </button>
      </PageHeader>

      <div className="row g-3">
        {items.map((cat, i) => (
          <div className="col-md-4" key={cat.id}>
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ height: 6, background: colors[i % colors.length] }}></div>
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: `${colors[i % colors.length]}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="bi bi-tag-fill" style={{ color: colors[i % colors.length] }}></i>
                      </div>
                      <h6 className="fw-bold mb-0">{cat.nome}</h6>
                    </div>
                    <p className="text-muted small mb-0">{cat.descricao}</p>
                  </div>
                  <div className="dropdown">
                    <button className="btn btn-sm btn-light" data-bs-toggle="dropdown"><i className="bi bi-three-dots-vertical"></i></button>
                    <ul className="dropdown-menu dropdown-menu-end border-0 shadow-sm">
                      <li>
                        <button className="dropdown-item" data-bs-toggle="modal" data-bs-target="#catModal"
                          onClick={() => { setForm(cat); setEditing(cat.id!); }}>
                          <i className="bi bi-pencil me-2"></i>Editar
                        </button>
                      </li>
                      <li>
                        <button className="dropdown-item text-danger" onClick={() => handleDelete(cat.id!)}>
                          <i className="bi bi-trash me-2"></i>Excluir
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-12 text-center text-muted py-5">
            <i className="bi bi-tags" style={{ fontSize: '3rem', opacity: 0.3 }}></i>
            <p className="mt-2">Nenhuma categoria cadastrada</p>
          </div>
        )}
      </div>

      <div className="modal fade" id="catModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Categoria' : 'Nova Categoria'}</h5>
              <button id="closeCatModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Nome</label>
                  <input className="form-control" required value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Descrição</label>
                  <textarea className="form-control" rows={3} value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })}></textarea>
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

export default CategoriasPage;
