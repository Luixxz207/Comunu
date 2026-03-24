# Usuários de Teste

Para testar o sistema, você pode criar os seguintes usuários ou usar estes dados de exemplo:

## Workspace: ABC123

### Arquiteto
- **Email:** arquiteto@teste.com
- **Senha:** 123456
- **Nome:** Carlos Silva
- **Código do Workspace:** ABC123 (gerado automaticamente)

### Dono da Obra
- **Email:** dono@teste.com
- **Senha:** 123456
- **Nome:** Maria Santos
- **Código do Workspace:** ABC123 (fornecido pelo arquiteto)

### Mestre de Obras
- **Email:** mestre@teste.com
- **Senha:** 123456
- **Nome:** João Ferreira
- **Código do Workspace:** ABC123 (fornecido pelo arquiteto)

## Como Testar

### 1. Criar Contas (Ordem Recomendada)

#### Passo 1: Criar Arquiteto
1. Acesse `/cadastro`
2. Selecione "Arquiteto"
3. Preencha:
   - Nome: Carlos Silva
   - Email: arquiteto@teste.com
   - Senha: 123456
4. Anote o código gerado (será algo como ABC123)

#### Passo 2: Criar Projeto
1. Como arquiteto, crie um novo projeto
2. Adicione materiais com valores

#### Passo 3: Compartilhar Código
1. Acesse `/perfil`
2. Copie o código do workspace (ex: ABC123)

#### Passo 4: Criar Dono da Obra
1. Faça logout (botão na página de perfil)
2. Acesse `/cadastro`
3. Selecione "Dono da Obra"
4. Preencha:
   - Nome: Maria Santos
   - Email: dono@teste.com
   - Senha: 123456
   - Código: ABC123
5. Faça login e veja o projeto

#### Passo 5: Criar Mestre de Obras
1. Faça logout
2. Acesse `/cadastro`
3. Selecione "Mestre de Obras"
4. Preencha:
   - Nome: João Ferreira
   - Email: mestre@teste.com
   - Senha: 123456
   - Código: ABC123
5. Faça login e teste as funcionalidades

### 2. Testar Funcionalidades

#### Como Arquiteto:
- ✅ Criar projeto
- ✅ Adicionar materiais
- ✅ Editar valores dos materiais
- ✅ Aprovar materiais extras
- ✅ Ver custos completos
- ✅ Registrar atrasos
- ✅ Visualizar equipe no perfil

#### Como Dono da Obra:
- ✅ Ver lista de projetos
- ✅ Ver detalhes e custos
- ✅ Aprovar/rejeitar materiais extras
- ✅ Acompanhar progresso
- ✅ Visualizar cronograma (somente leitura)
- ❌ Não pode criar projetos
- ❌ Não pode adicionar materiais
- ❌ Não pode marcar compra/instalação

#### Como Mestre de Obras:
- ✅ Ver lista de projetos
- ✅ Marcar materiais como comprados
- ✅ Marcar materiais como instalados
- ✅ Solicitar materiais extras
- ✅ Registrar atrasos
- ✅ Ver cronograma
- ❌ Não pode criar projetos
- ❌ Não pode adicionar materiais base
- ❌ Não pode aprovar materiais extras

### 3. Cenários de Teste

#### Cenário A: Fluxo Completo de Material Extra
1. Login como Mestre de Obras
2. Acesse um projeto → "Área dos Funcionários"
3. Solicite material extra (ex: Tinta, 10 litros, R$50/litro)
4. Logout e login como Dono da Obra
5. Acesse o mesmo projeto → Aba "Extras"
6. Aprove o material
7. Logout e login como Mestre de Obras
8. Marque o material extra como comprado

#### Cenário B: Acompanhamento de Progresso
1. Login como Arquiteto
2. Crie projeto com materiais
3. Login como Mestre de Obras
4. Marque materiais como comprados e instalados
5. Login como Dono da Obra
6. Veja o progresso aumentando automaticamente

#### Cenário C: Gestão de Atrasos
1. Login como Mestre de Obras
2. Acesse projeto → Botão de alertas
3. Registre um atraso
4. Login como Arquiteto
5. Visualize o atraso e marque como resolvido

## Dicas de Teste

### LocalStorage
Para resetar tudo e começar do zero:
```javascript
// No console do navegador
localStorage.clear();
location.reload();
```

### Ver Dados Salvos
```javascript
// Ver usuários
console.log(JSON.parse(localStorage.getItem('users')));

// Ver usuário atual
console.log(JSON.parse(localStorage.getItem('currentUser')));

// Ver projetos
console.log(JSON.parse(localStorage.getItem('projects')));
```

### Múltiplos Workspaces
Para testar múltiplos workspaces:
1. Crie um arquiteto A (código: ABC123)
2. Crie um arquiteto B (código: XYZ789)
3. Crie membros vinculados a cada workspace
4. Verifique que cada equipe vê apenas seus projetos

## Validações a Testar

### Segurança
- [ ] Não é possível fazer login com email errado
- [ ] Não é possível fazer login com senha errada
- [ ] Não é possível acessar rotas sem estar logado
- [ ] Dono da Obra não consegue acessar `/nova-obra`
- [ ] Mestre de Obras não consegue acessar `/materiais/:id`
- [ ] Código inválido não permite cadastro

### Funcionalidades
- [ ] Código de workspace conecta as três contas
- [ ] Projetos são filtrados por workspace
- [ ] Materiais extras aparecem apenas após aprovação no custo total
- [ ] Progresso calcula corretamente (60% materiais + 40% tempo)
- [ ] Atrasos são registrados corretamente
- [ ] Nome do solicitante é automático (não precisa digitar)

### Interface
- [ ] Cores diferentes para cada tipo de usuário
- [ ] Ícones apropriados para cada perfil
- [ ] Botões desabilitados quando não tem permissão
- [ ] Mensagens claras quando aguardando ação de outro usuário
- [ ] Código do workspace fácil de copiar
