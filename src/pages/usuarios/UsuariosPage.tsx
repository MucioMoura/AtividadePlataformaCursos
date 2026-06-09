import React, { useEffect, useState } from 'react';
import { usuarioService } from '../../services/api';
import { Usuario } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const emptyUsuario: Usuario = { nomeCompleto: '', email: '', senhaHash: '', dataCadastro: new Date().toISOString().split('T')[0], role: 'aluno' };

const UsuariosPage: React.FC = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [form, setForm] = useState<Usuario>(emptyUsuario);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const load = () => usuarioService.getAll().then(setUsuarios);

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing !== null) {
        await usuarioService.update(editing, form);
      } else {
        await usuarioService.create(form);
      }
      setForm(emptyUsuario);
      setEditing(null);
      await load();
      (document.getElementById('closeUsuarioModal') as HTMLElement)?.click();
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (u: Usuario) => {
    setForm(u);
    setEditing(u.id!);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Excluir este usuário?')) {
      await usuarioService.delete(id);
      load();
    }
  };

  const filtered = usuarios.filter(u =>
    u.nomeCompleto.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Usuários" subtitle="Gerencie os usuários da plataforma" icon="bi-people-fill">
        <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#usuarioModal"
          onClick={() => { setForm(emptyUsuario); setEditing(null); }}>
          <i className="bi bi-plus-lg me-1"></i>Novo Usuário
        </button>
      </PageHeader>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
        <div className="card-body p-4">
          <div className="mb-3">
            <div className="input-group" style={{ maxWidth: 320 }}>
              <span className="input-group-text bg-light border-0"><i className="bi bi-search text-muted"></i></span>
              <input className="form-control border-0 bg-light" placeholder="Buscar usuário..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr style={{ borderBottom: '2px solid #f0f2f5' }}>
                  <th className="text-muted fw-semibold small">ID</th>
                  <th className="text-muted fw-semibold small">NOME</th>
                  <th className="text-muted fw-semibold small">EMAIL</th>
                  <th className="text-muted fw-semibold small">PERFIL</th>
                  <th className="text-muted fw-semibold small">CADASTRO</th>
                  <th className="text-muted fw-semibold small">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td><span className="badge bg-light text-dark">#{u.id}</span></td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#e94560', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13 }}>
                          {u.nomeCompleto.charAt(0)}
                        </div>
                        <span className="fw-semibold">{u.nomeCompleto}</span>
                      </div>
                    </td>
                    <td className="text-muted small">{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === 'instrutor' ? 'bg-primary' : 'bg-success'}`}>
                        {u.role || 'aluno'}
                      </span>
                    </td>
                    <td className="text-muted small">{u.dataCadastro}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" data-bs-toggle="modal" data-bs-target="#usuarioModal" onClick={() => handleEdit(u)}>
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id!)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="text-center text-muted py-4">Nenhum usuário encontrado</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      <div className="modal fade" id="usuarioModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">{editing ? 'Editar Usuário' : 'Novo Usuário'}</h5>
              <button type="button" className="btn-close" id="closeUsuarioModal" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Nome Completo</label>
                  <input className="form-control" required value={form.nomeCompleto} onChange={e => setForm({ ...form, nomeCompleto: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Email</label>
                  <input type="email" className="form-control" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Senha</label>
                  <input type="password" className="form-control" required={!editing} value={form.senhaHash} onChange={e => setForm({ ...form, senhaHash: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Perfil</label>
                  <select className="form-select" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                    <option value="aluno">Aluno</option>
                    <option value="instrutor">Instrutor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data de Cadastro</label>
                  <input type="date" className="form-control" value={form.dataCadastro} onChange={e => setForm({ ...form, dataCadastro: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm me-1"></span> : <i className="bi bi-check-lg me-1"></i>}
                  {editing ? 'Salvar' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsuariosPage;
