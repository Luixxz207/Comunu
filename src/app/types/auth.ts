export type UserRole = 'arquiteto' | 'dono-obra' | 'mestre-obras';

export interface User {
  id: string;
  nome: string;
  email: string;
  senha: string;
  role: UserRole;
  workspaceCode?: string; // Código que conecta os usuários
}

export interface Workspace {
  code: string; // Código único do workspace
  arquitetoId: string;
  donoObraId?: string;
  mestreObrasId?: string;
  createdAt: string;
}
