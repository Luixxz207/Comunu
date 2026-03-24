# Sistema de Autenticação - Logística de Obras

## Visão Geral

O sistema possui três tipos de usuário que trabalham de forma interligada através de um código único gerado pelo arquiteto:

### Tipos de Usuário

#### 1. Arquiteto (Administrador do Projeto)
- **Cor de identificação:** Azul
- **Ícone:** Building2 (prédio)
- **Permissões:**
  - Criar e editar projetos
  - Adicionar e gerenciar materiais
  - Definir valores dos materiais
  - Visualizar custos completos
  - Aprovar materiais extras solicitados
  - Gerenciar cronograma
  - Registrar atrasos
  - Gerar código de workspace para compartilhar com a equipe

#### 2. Dono da Obra (Financeiro)
- **Cor de identificação:** Verde
- **Ícone:** User
- **Permissões:**
  - Visualizar todos os projetos do workspace
  - Visualizar custos completos e detalhados
  - Aprovar ou rejeitar materiais extras solicitados
  - Acompanhar progresso da obra
  - Visualizar cronograma e atrasos (somente leitura)

#### 3. Mestre de Obras (Execução)
- **Cor de identificação:** Laranja
- **Ícone:** Hammer
- **Permissões:**
  - Marcar materiais como comprados
  - Marcar materiais como instalados
  - Solicitar materiais extras
  - Registrar atrasos na obra
  - Visualizar cronograma e progresso

## Como Funciona o Sistema

### 1. Cadastro Inicial

#### Arquiteto (Primeiro Usuário)
1. Acessa `/cadastro`
2. Seleciona "Arquiteto"
3. Preenche nome, email e senha
4. Sistema gera automaticamente um código de 6 caracteres (ex: ABC123)
5. Após o cadastro, pode visualizar o código na página de perfil

#### Dono da Obra e Mestre de Obras
1. Recebem o código do arquiteto
2. Acessam `/cadastro`
3. Selecionam seu tipo de usuário
4. Preenchem nome, email, senha
5. Inserem o código fornecido pelo arquiteto
6. Sistema valida o código e cria a conta vinculada ao workspace

### 2. Login
1. Acessa `/login`
2. Seleciona o tipo de usuário
3. Insere email e senha
4. Sistema valida credenciais e tipo de usuário
5. Redireciona para a home

### 3. Fluxo de Trabalho

```
ARQUITETO
   ↓
   Cria projeto
   ↓
   Adiciona materiais com valores
   ↓
   Compartilha código: ABC123
   ↓
DONO DA OBRA               MESTRE DE OBRAS
   ↓                             ↓
   Cadastra com código          Cadastra com código
   ↓                             ↓
   Visualiza custos             Marca compras
   ↓                             ↓
   Aprova extras                Marca instalações
                                 ↓
                                 Solicita materiais extras
                                 ↓
                    ← ARQUITETO/DONO aprovam →
```

## Páginas do Sistema

### Páginas Públicas (Sem autenticação)
- `/login` - Tela de login
- `/cadastro` - Tela de cadastro

### Páginas Autenticadas

#### Comum a Todos
- `/` - Home (lista de obras do workspace)
- `/perfil` - Visualizar perfil, código e equipe
- `/obra/:id` - Detalhes da obra

#### Apenas Arquiteto
- `/nova-obra` - Criar nova obra
- `/materiais/:id` - Gerenciar materiais da obra

#### Arquiteto e Mestre de Obras
- `/atrasos/:id` - Gerenciar atrasos
- `/funcionarios/:id` - Solicitar materiais extras

#### Arquiteto e Dono da Obra
- Aprovar materiais extras (na página de detalhes)

## Estrutura de Dados

### User
```typescript
{
  id: string;
  nome: string;
  email: string;
  senha: string;
  role: 'arquiteto' | 'dono-obra' | 'mestre-obras';
  workspaceCode: string; // Código que conecta os usuários
}
```

### Project (atualizado)
```typescript
{
  ...campos existentes,
  workspaceCode: string; // Vincula ao workspace
  criadoPor: string; // ID do arquiteto criador
}
```

## Storage (LocalStorage)

### Chaves utilizadas
- `currentUser` - Usuário logado no momento
- `users` - Array com todos os usuários cadastrados
- `projects` - Array com todos os projetos (filtrados por workspaceCode)

## Segurança

### Validações Implementadas
- ✅ Verificação de email único no cadastro
- ✅ Senha mínima de 6 caracteres
- ✅ Validação de código de workspace
- ✅ Verificação de tipo de usuário no login
- ✅ Proteção de rotas por permissão
- ✅ Filtro de projetos por workspace

### Redirecionamentos Automáticos
- Usuário não logado → `/login`
- Tentativa de acessar página sem permissão → `/`
- Login bem-sucedido → `/`

## Exemplos de Uso

### Cenário 1: Novo Projeto
```
1. Arquiteto cria conta (código gerado: XYZ789)
2. Arquiteto cria novo projeto "Casa da Praia"
3. Arquiteto adiciona materiais com valores
4. Arquiteto compartilha código XYZ789

5. Dono da Obra cadastra com código XYZ789
6. Dono da Obra vê o projeto e custos

7. Mestre de Obras cadastra com código XYZ789
8. Mestre marca materiais como comprados/instalados
```

### Cenário 2: Material Extra
```
1. Mestre de Obras solicita "Tinta Extra - 20 litros"
2. Sistema registra com nome do mestre automaticamente
3. Dono da Obra e/ou Arquiteto visualizam solicitação
4. Dono da Obra aprova a solicitação
5. Custo é automaticamente somado ao total
6. Mestre marca como comprado quando adquirido
```

## Melhorias Futuras Sugeridas
- [ ] Recuperação de senha por email
- [ ] Notificações push para aprovações
- [ ] Chat entre membros da equipe
- [ ] Histórico de alterações
- [ ] Exportação de relatórios PDF
- [ ] Múltiplos workspaces por usuário
- [ ] Fotos do progresso da obra
- [ ] Assinatura digital de aprovações
