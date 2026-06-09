import React, { useEffect, useState } from 'react';
import { planoService } from '../../services/api';
import { Plano } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const empty: Plano = { nome: '', descricao: '', preco: 0, duracaoMeses: 1 };

const PlanosPage: React.FC = () => {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [form, setForm] = useState<Plano>(empty);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const load = () => planoService.getAll().then(setPlanos);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await planoService.update(editing, form);
      else await planoService.create(form);
      setForm(empty); setEditing(null);
      await load();
      (document.getElementById('closePlanoModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir plano?')) { await planoService.delete(id); load(); }
  };

  const highlights = ['#4361ee', '#e94560', '#1abc9c'];

  return (
    <div>
      <PageHeader title="Planos" subtitle="Configure os planos de assinatura" icon="bi-credit-card-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#planoModal"
          onClick={() => { setForm(empty); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Novo Plano
        </button>
      </PageHeader>

      <div className="row g-4 justify-content-center">
        {planos.map((p, i) => (
          <div className="col-md-4" key={p.id}>
            <div className="card border-0 shadow h-100 text-center" style={{ borderRadius: 20, overflow: 'hidden', transform: i === 1 ? 'scale(1.04)' : 'none' }}>
              <div style={{ height: 6, background: highlights[i % highlights.length] }}></div>
              <div className="card-body p-4">
                {i === 1 && <span className="badge mb-2" style={{ background: '#e94560', color: '#fff' }}>MAIS POPULAR</span>}
                <h5 className="fw-bold mb-1">{p.nome}</h5>
                <p className="text-muted small mb-3">{p.descricao}</p>
                <div className="mb-3">
                  <span style={{ fontSize: '2.5rem', fontWeight: 800, color: highlights[i % highlights.length] }}>
                    R$ {p.preco.toFixed(2)}
                  </span>
                  <span className="text-muted small">/{p.duracaoMeses > 1 ? `${p.duracaoMeses} meses` : 'mês'}</span>
                </div>
                <div className="d-flex gap-2 justify-content-center mt-3">
                  <button className="btn btn-sm btn-outline-primary" data-bs-toggle="modal" data-bs-target="#planoModal"
                    onClick={() => { setForm(p); setEditing(p.id!); }}>
                    <i className="bi bi-pencil me-1"></i>Editar
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id!)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {planos.length === 0 && (
          <div className="col-12 text-center py-5 text-muted">
            <i className="bi bi-credit-card" style={{ fontSize: '3rem', opacity: 0.3 }}></i>
            <p className="mt-2">Nenhum plano cadastrado</p>
          </div>
        )}
      </div>

      <div className="modal fade" id="planoModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Plano' : 'Novo Plano'}</h5>
              <button id="closePlanoModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Nome do Plano</label>
                  <input className="form-control" required value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Descrição</label>
                  <textarea className="form-control" rows={2} value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })}></textarea>
                </div>
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label fw-semibold small">Preço (R$)</label>
                    <input type="number" step="0.01" min="0" className="form-control" required value={form.preco} onChange={e => setForm({ ...form, preco: Number(e.target.value) })} />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-semibold small">Duração (meses)</label>
                    <input type="number" min="1" className="form-control" required value={form.duracaoMeses} onChange={e => setForm({ ...form, duracaoMeses: Number(e.target.value) })} />
                  </div>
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

export default PlanosPage;
