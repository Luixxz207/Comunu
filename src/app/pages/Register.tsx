import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Building2, User as UserIcon, Hammer, Lock, Mail, Eye, EyeOff, UserCircle, Key } from 'lucide-react';
import { saveUser, setCurrentUser, getRoleLabel, generateWorkspaceCode, findUserByEmail, getUsers } from '../utils/auth';
import { User, UserRole } from '../types/auth';

export default function Register() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [workspaceCode, setWorkspaceCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedRole) {
      setError('Selecione um tipo de usuário');
      return;
    }

    if (senha !== confirmarSenha) {
      setError('As senhas não coincidem');
      return;
    }

    if (senha.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    if (findUserByEmail(email)) {
      setError('Este email já está cadastrado');
      return;
    }

    // Se for Dono da Obra ou Mestre de Obras, precisa de código
    if ((selectedRole === 'dono-obra' || selectedRole === 'mestre-obras') && !workspaceCode) {
      setError('Digite o código fornecido pelo arquiteto');
      return;
    }

    // Validar se o código existe (se não for arquiteto)
    if (selectedRole !== 'arquiteto' && workspaceCode) {
      const users = getUsers();
      const arquiteto = users.find(u => u.role === 'arquiteto' && u.workspaceCode === workspaceCode);
      if (!arquiteto) {
        setError('Código inválido');
        return;
      }
    }

    const newUser: User = {
      id: Date.now().toString(),
      nome,
      email,
      senha,
      role: selectedRole,
      workspaceCode: selectedRole === 'arquiteto' ? generateWorkspaceCode() : workspaceCode,
    };

    saveUser(newUser);
    setCurrentUser(newUser);
    navigate('/');
  };

  const roles = [
    {
      value: 'arquiteto' as UserRole,
      label: 'Arquiteto',
      description: 'Cria projetos e gera códigos',
      icon: Building2,
      color: 'blue',
    },
    {
      value: 'dono-obra' as UserRole,
      label: 'Dono da Obra',
      description: 'Aprova custos e materiais',
      icon: UserIcon,
      color: 'green',
    },
    {
      value: 'mestre-obras' as UserRole,
      label: 'Mestre de Obras',
      description: 'Gerencia execução',
      icon: Hammer,
      color: 'orange',
    },
  ];

  const selectedRoleData = roles.find(r => r.value === selectedRole);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Criar Conta</h1>
          <p className="text-gray-600">Cadastre-se para começar</p>
        </div>

        {/* Register Card */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {!selectedRole ? (
            <>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Selecione seu perfil</h2>
              <div className="space-y-3">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <button
                      key={role.value}
                      onClick={() => setSelectedRole(role.value)}
                      className={`w-full flex items-center gap-4 p-4 border-2 rounded-lg transition-all hover:border-${role.color}-600 hover:bg-${role.color}-50`}
                    >
                      <div className={`p-3 rounded-lg bg-${role.color}-100 text-${role.color}-600`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="text-left flex-1">
                        <div className="font-medium text-gray-900">{role.label}</div>
                        <div className="text-sm text-gray-600">{role.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t">
                <button
                  onClick={() => navigate('/login')}
                  className="w-full text-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Já tenho uma conta
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setSelectedRole(null);
                  setError('');
                }}
                className="text-sm text-gray-600 hover:text-gray-900 mb-4"
              >
                ← Voltar
              </button>

              <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-lg">
                {selectedRoleData && (
                  <>
                    <div className={`p-2 rounded-lg bg-${selectedRoleData.color}-100 text-${selectedRoleData.color}-600`}>
                      {<selectedRoleData.icon className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{selectedRoleData.label}</div>
                      <div className="text-sm text-gray-600">{selectedRoleData.description}</div>
                    </div>
                  </>
                )}
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <div className="relative">
                    <UserCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      id="nome"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="João Silva"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-2">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="senha"
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmarSenha" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirmar Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="confirmarSenha"
                      value={confirmarSenha}
                      onChange={(e) => setConfirmarSenha(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      required
                    />
                  </div>
                </div>

                {selectedRole !== 'arquiteto' && (
                  <div>
                    <label htmlFor="workspaceCode" className="block text-sm font-medium text-gray-700 mb-2">
                      Código do Workspace
                    </label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        id="workspaceCode"
                        value={workspaceCode}
                        onChange={(e) => setWorkspaceCode(e.target.value.toUpperCase())}
                        placeholder="ABC123"
                        maxLength={6}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none uppercase"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Digite o código fornecido pelo arquiteto
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Criar Conta
                </button>
              </form>

              <div className="mt-4 text-center">
                <button
                  onClick={() => navigate('/login')}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Já tem conta? Faça login
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
