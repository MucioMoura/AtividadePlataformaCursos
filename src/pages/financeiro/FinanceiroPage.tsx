import React, { useEffect, useState } from 'react';
import { assinaturaService, pagamentoService, usuarioService, planoService } from '../../services/api';
import { Assinatura, Pagamento, Usuario, Plano } from '../../models';
import PageHeader from '../../components/common/PageHeader';

const emptyAssinatura: Assinatura = { idUsuario: 0, idPlano: 0, dataInicio: new Date().toISOString().split('T')[0], dataFim: '' };
const emptyPagamento: Pagamento = { idAssinatura: 0, valorPago: 0, dataPagamento: new Date().toISOString().split('T')[0], metodoPagamento: 'Cartão de Crédito', idTransacaoGateway: '' };

const gerarTransacao = () => `TXN-${Date.now().toString(36).toUpperCase()}`;
const metodos = ['Cartão de Crédito', 'Cartão de Débito', 'PIX', 'Boleto'];

const FinanceiroPage: React.FC = () => {
  const [assinaturas, setAssinaturas] = useState<Assinatura[]>([]);
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [formA, setFormA] = useState<Assinatura>(emptyAssinatura);
  const [formP, setFormP] = useState<Pagamento>({ ...emptyPagamento, idTransacaoGateway: gerarTransacao() });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'assinaturas' | 'pagamentos'>('assinaturas');

  const load = async () => {
    const [a, p, u, pl] = await Promise.all([assinaturaService.getAll(), pagamentoService.getAll(), usuarioService.getAll(), planoService.getAll()]);
    setAssinaturas(a); setPagamentos(p); setUsuarios(u); setPlanos(pl);
  };
  useEffect(() => { load(); }, []);

  const calcDataFim = (dataInicio: string, meses: number): string => {
    if (!dataInicio) return '';
    const d = new Date(dataInicio);
    d.setMonth(d.getMonth() + meses);
    return d.toISOString().split('T')[0];
  };

  const handleSubmitAssinatura = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const plano = planos.find(p => p.id === formA.idPlano);
      const dataFim = calcDataFim(formA.dataInicio, plano?.duracaoMeses || 1);
      await assinaturaService.create({ ...formA, dataFim });
      setFormA(emptyAssinatura);
      await load();
      (document.getElementById('closeAssModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const handleSubmitPagamento = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await pagamentoService.create({ ...formP, idTransacaoGateway: gerarTransacao() });
      setFormP({ ...emptyPagamento, idTransacaoGateway: gerarTransacao() });
      await load();
      (document.getElementById('closePagModal') as HTMLElement)?.click();
    } finally { setLoading(false); }
  };

  const getNome = (id: number) => usuarios.find(u => u.id === id)?.nomeCompleto || '-';
  const getPlanoNome = (id: number) => planos.find(p => p.id === id)?.nome || '-';
  const getPrecoPlano = (id: number) => planos.find(p => p.id === id)?.preco || 0;

  const totalFaturado = pagamentos.reduce((sum, p) => sum + p.valorPago, 0);
  const assinaturasAtivas = assinaturas.filter(a => new Date(a.dataFim) >= new Date()).length;

  return (
    <div>
      <PageHeader title="Financeiro" subtitle="Gerencie assinaturas e pagamentos" icon="bi-cash-stack">
        <div className="d-flex gap-2">
          <button className="btn btn-outline-danger btn-sm" data-bs-toggle="modal" data-bs-target="#assModal">
            <i className="bi bi-plus-lg me-1"></i>Nova Assinatura
          </button>
          <button className="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#pagModal">
            <i className="bi bi-credit-card me-1"></i>Registrar Pagamento
          </button>
        </div>
      </PageHeader>

      {/* KPIs */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
            <div className="card-body p-3">
              <p className="text-muted small mb-1">Total Faturado</p>
              <h4 className="fw-bold mb-0" style={{ color: '#4caf50' }}>R$ {totalFaturado.toFixed(2)}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
            <div className="card-body p-3">
              <p className="text-muted small mb-1">Assinaturas Ativas</p>
              <h4 className="fw-bold mb-0" style={{ color: '#4361ee' }}>{assinaturasAtivas}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
            <div className="card-body p-3">
              <p className="text-muted small mb-1">Total Assinaturas</p>
              <h4 className="fw-bold mb-0">{assinaturas.length}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
            <div className="card-body p-3">
              <p className="text-muted small mb-1">Total Pagamentos</p>
              <h4 className="fw-bold mb-0">{pagamentos.length}</h4>
            </div>
          </div>
        </div>
      </div>

      <ul className="nav nav-pills mb-3">
        {(['assinaturas', 'pagamentos'] as const).map(t => (
          <li className="nav-item" key={t}>
            <button className={`nav-link me-2 ${tab === t ? 'active' : ''}`}
              style={{ background: tab === t ? '#e94560' : 'transparent', color: tab === t ? '#fff' : '#555' }}
              onClick={() => setTab(t)}>
              <i className={`bi ${t === 'assinaturas' ? 'bi-calendar-check' : 'bi-receipt'} me-1`}></i>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
        <div className="card-body p-0">
          {tab === 'assinaturas' && (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead style={{ background: '#f8f9fa' }}>
                  <tr>
                    <th className="px-4 py-3 text-muted fw-semibold small">ID</th>
                    <th className="text-muted fw-semibold small">USUÁRIO</th>
                    <th className="text-muted fw-semibold small">PLANO</th>
                    <th className="text-muted fw-semibold small">INÍCIO</th>
                    <th className="text-muted fw-semibold small">FIM</th>
                    <th className="text-muted fw-semibold small">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {assinaturas.map(a => {
                    const ativa = new Date(a.dataFim) >= new Date();
                    return (
                      <tr key={a.id}>
                        <td className="px-4"><span className="badge bg-light text-dark">#{a.id}</span></td>
                        <td className="fw-semibold">{getNome(a.idUsuario)}</td>
                        <td><span className="badge bg-primary bg-opacity-10 text-primary">{getPlanoNome(a.idPlano)}</span></td>
                        <td className="text-muted small">{a.dataInicio}</td>
                        <td className="text-muted small">{a.dataFim}</td>
                        <td><span className={`badge ${ativa ? 'bg-success' : 'bg-secondary'}`}>{ativa ? 'Ativa' : 'Expirada'}</span></td>
                      </tr>
                    );
                  })}
                  {assinaturas.length === 0 && <tr><td colSpan={6} className="text-center text-muted py-4">Nenhuma assinatura</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'pagamentos' && (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead style={{ background: '#f8f9fa' }}>
                  <tr>
                    <th className="px-4 py-3 text-muted fw-semibold small">ID</th>
                    <th className="text-muted fw-semibold small">ASSINATURA</th>
                    <th className="text-muted fw-semibold small">VALOR</th>
                    <th className="text-muted fw-semibold small">MÉTODO</th>
                    <th className="text-muted fw-semibold small">DATA</th>
                    <th className="text-muted fw-semibold small">TRANSAÇÃO</th>
                  </tr>
                </thead>
                <tbody>
                  {pagamentos.map(p => (
                    <tr key={p.id}>
                      <td className="px-4"><span className="badge bg-light text-dark">#{p.id}</span></td>
                      <td className="text-muted small">Assinatura #{p.idAssinatura}</td>
                      <td className="fw-bold" style={{ color: '#4caf50' }}>R$ {p.valorPago.toFixed(2)}</td>
                      <td>
                        <span className="badge bg-light text-dark">
                          <i className={`bi ${p.metodoPagamento === 'PIX' ? 'bi-qr-code' : 'bi-credit-card'} me-1`}></i>
                          {p.metodoPagamento}
                        </span>
                      </td>
                      <td className="text-muted small">{p.dataPagamento}</td>
                      <td><span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#4361ee' }}>{p.idTransacaoGateway}</span></td>
                    </tr>
                  ))}
                  {pagamentos.length === 0 && <tr><td colSpan={6} className="text-center text-muted py-4">Nenhum pagamento registrado</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal Assinatura */}
      <div className="modal fade" id="assModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Nova Assinatura</h5>
              <button id="closeAssModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmitAssinatura}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Usuário</label>
                  <select className="form-select" required value={formA.idUsuario} onChange={e => setFormA({ ...formA, idUsuario: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {usuarios.map(u => <option key={u.id} value={u.id}>{u.nomeCompleto}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Plano</label>
                  <select className="form-select" required value={formA.idPlano} onChange={e => setFormA({ ...formA, idPlano: Number(e.target.value) })}>
                    <option value="">Selecione...</option>
                    {planos.map(p => <option key={p.id} value={p.id}>{p.nome} - R$ {p.preco.toFixed(2)}/{p.duracaoMeses}m</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data de Início</label>
                  <input type="date" className="form-control" required value={formA.dataInicio} onChange={e => setFormA({ ...formA, dataInicio: e.target.value })} />
                </div>
                {formA.idPlano > 0 && formA.dataInicio && (
                  <div className="alert alert-light border small">
                    <i className="bi bi-calendar me-1 text-primary"></i>
                    Data de término: <strong>{calcDataFim(formA.dataInicio, planos.find(p => p.id === formA.idPlano)?.duracaoMeses || 1)}</strong>
                  </div>
                )}
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>Assinar</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal Pagamento */}
      <div className="modal fade" id="pagModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Registrar Pagamento</h5>
              <button id="closePagModal" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form onSubmit={handleSubmitPagamento}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Assinatura</label>
                  <select className="form-select" required value={formP.idAssinatura}
                    onChange={e => {
                      const ass = assinaturas.find(a => a.id === Number(e.target.value));
                      setFormP({ ...formP, idAssinatura: Number(e.target.value), valorPago: ass ? getPrecoPlano(ass.idPlano) : 0 });
                    }}>
                    <option value="">Selecione...</option>
                    {assinaturas.map(a => <option key={a.id} value={a.id}>#{a.id} - {getNome(a.idUsuario)} / {getPlanoNome(a.idPlano)}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Valor Pago (R$)</label>
                  <input type="number" step="0.01" className="form-control" required value={formP.valorPago} onChange={e => setFormP({ ...formP, valorPago: Number(e.target.value) })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Método de Pagamento</label>
                  <select className="form-select" value={formP.metodoPagamento} onChange={e => setFormP({ ...formP, metodoPagamento: e.target.value })}>
                    {metodos.map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Data do Pagamento</label>
                  <input type="date" className="form-control" value={formP.dataPagamento} onChange={e => setFormP({ ...formP, dataPagamento: e.target.value })} />
                </div>
                <div className="alert alert-light border small">
                  <i className="bi bi-shield-check me-1 text-success"></i>
                  ID da Transação: <strong style={{ fontFamily: 'monospace' }}>{formP.idTransacaoGateway}</strong>
                </div>
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" className="btn btn-danger" disabled={loading}>
                  <i className="bi bi-check-circle me-1"></i>Registrar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceiroPage;
