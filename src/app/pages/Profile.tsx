import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Copy, Check, Building2, User as UserIcon, Hammer, LogOut, Users } from 'lucide-react';
import { getCurrentUser, logout, getRoleLabel, getUsers } from '../utils/auth';
import { User } from '../types/auth';

export default function Profile() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [copied, setCopied] = useState(false);

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const handleCopyCode = () => {
    if (currentUser.workspaceCode) {
      navigator.clipboard.writeText(currentUser.workspaceCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'arquiteto':
        return Building2;
      case 'dono-obra':
        return UserIcon;
      case 'mestre-obras':
        return Hammer;
      default:
        return UserIcon;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'arquiteto':
        return 'blue';
      case 'dono-obra':
        return 'green';
      case 'mestre-obras':
        return 'orange';
      default:
        return 'gray';
    }
  };

  const Icon = getRoleIcon(currentUser.role);
  const color = getRoleColor(currentUser.role);

  // Buscar membros da equipe
  const allUsers = getUsers();
  const teamMembers = currentUser.workspaceCode
    ? allUsers.filter(u => u.workspaceCode === currentUser.workspaceCode && u.id !== currentUser.id)
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Perfil</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* User Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className={`flex items-center gap-4 mb-4 p-4 bg-${color}-50 rounded-lg`}>
            <div className={`p-3 rounded-full bg-${color}-100`}>
              <Icon className={`w-8 h-8 text-${color}-600`} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{currentUser.nome}</h2>
              <p className="text-sm text-gray-600">{getRoleLabel(currentUser.role)}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <p className="text-gray-900">{currentUser.email}</p>
            </div>
          </div>
        </div>

        {/* Workspace Code Card */}
        {currentUser.workspaceCode && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Código do Workspace</h3>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-gray-100 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-gray-900 tracking-wider">
                  {currentUser.workspaceCode}
                </p>
              </div>
              <button
                onClick={handleCopyCode}
                className={`p-4 rounded-lg transition-colors ${
                  copied
                    ? 'bg-green-100 text-green-600'
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                }`}
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-3">
              {currentUser.role === 'arquiteto'
                ? 'Compartilhe este código com o dono da obra e mestre de obras para conectá-los ao seu workspace'
                : 'Use este código para acessar projetos compartilhados'}
            </p>
          </div>
        )}

        {/* Team Members Card */}
        {teamMembers.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900">Membros da Equipe</h3>
            </div>
            <div className="space-y-3">
              {teamMembers.map((member: User) => {
                const MemberIcon = getRoleIcon(member.role);
                const memberColor = getRoleColor(member.role);
                return (
                  <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-full bg-${memberColor}-100`}>
                      <MemberIcon className={`w-5 h-5 text-${memberColor}-600`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{member.nome}</p>
                      <p className="text-sm text-gray-600">{getRoleLabel(member.role)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Permissions Card */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Suas Permissões</h3>
          <div className="space-y-2 text-sm">
            {currentUser.role === 'arquiteto' && (
              <>
                <p className="text-gray-700">✓ Criar e editar projetos</p>
                <p className="text-gray-700">✓ Adicionar e gerenciar materiais</p>
                <p className="text-gray-700">✓ Visualizar custos completos</p>
                <p className="text-gray-700">✓ Aprovar materiais extras</p>
                <p className="text-gray-700">✓ Gerenciar cronograma</p>
              </>
            )}
            {currentUser.role === 'dono-obra' && (
              <>
                <p className="text-gray-700">✓ Visualizar projetos</p>
                <p className="text-gray-700">✓ Visualizar custos completos</p>
                <p className="text-gray-700">✓ Aprovar materiais extras</p>
                <p className="text-gray-700">✓ Acompanhar progresso</p>
              </>
            )}
            {currentUser.role === 'mestre-obras' && (
              <>
                <p className="text-gray-700">✓ Marcar materiais como comprados</p>
                <p className="text-gray-700">✓ Marcar materiais como instalados</p>
                <p className="text-gray-700">✓ Solicitar materiais extras</p>
                <p className="text-gray-700">✓ Registrar atrasos</p>
                <p className="text-gray-700">✓ Visualizar cronograma</p>
              </>
            )}
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Sair da Conta
        </button>
      </div>
    </div>
  );
}
