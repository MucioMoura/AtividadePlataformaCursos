// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

// Generic CRUD factory
const createService = <T>(endpoint: string) => ({
  getAll: () => api.get<T[]>(`/${endpoint}`).then(r => r.data),
  getById: (id: number) => api.get<T>(`/${endpoint}/${id}`).then(r => r.data),
  create: (data: T) => api.post<T>(`/${endpoint}`, data).then(r => r.data),
  update: (id: number, data: Partial<T>) => api.put<T>(`/${endpoint}/${id}`, data).then(r => r.data),
  delete: (id: number) => api.delete(`/${endpoint}/${id}`).then(r => r.data),
  getWhere: (params: Record<string, unknown>) => api.get<T[]>(`/${endpoint}`, { params }).then(r => r.data),
});

import type {
  Usuario, Categoria, Curso, Modulo, Aula,
  Matricula, ProgressoAula, Avaliacao, Trilha,
  TrilhaCurso, Certificado, Plano, Assinatura, Pagamento
} from '../models';

export const usuarioService = createService<Usuario>('usuarios');
export const categoriaService = createService<Categoria>('categorias');
export const cursoService = createService<Curso>('cursos');
export const moduloService = createService<Modulo>('modulos');
export const aulaService = createService<Aula>('aulas');
export const matriculaService = createService<Matricula>('matriculas');
export const progressoService = createService<ProgressoAula>('progressoAulas');
export const avaliacaoService = createService<Avaliacao>('avaliacoes');
export const trilhaService = createService<Trilha>('trilhas');
export const trilhaCursoService = createService<TrilhaCurso>('trilhasCursos');
export const certificadoService = createService<Certificado>('certificados');
export const planoService = createService<Plano>('planos');
export const assinaturaService = createService<Assinatura>('assinaturas');
export const pagamentoService = createService<Pagamento>('pagamentos');

export default api;
