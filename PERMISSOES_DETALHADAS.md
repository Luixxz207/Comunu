# Matriz de Permissões Detalhadas

## Tabela Resumida

| Funcionalidade | Arquiteto | Dono da Obra | Mestre de Obras |
|----------------|-----------|--------------|-----------------|
| **PROJETOS** |
| Criar projeto | ✅ | ❌ | ❌ |
| Visualizar projetos | ✅ | ✅ | ✅ |
| Editar projeto | ✅ | ❌ | ❌ |
| **MATERIAIS BASE** |
| Adicionar material | ✅ | ❌ | ❌ |
| Editar material | ✅ | ❌ | ❌ |
| Remover material | ✅ | ❌ | ❌ |
| Definir valores | ✅ | ❌ | ❌ |
| Marcar como comprado | ✅ | ❌ | ✅ |
| Marcar como instalado | ✅ | ❌ | ✅ |
| **MATERIAIS EXTRAS** |
| Solicitar material extra | ❌ | ❌ | ✅ |
| Aprovar material extra | ✅ | ✅ | ❌ |
| Rejeitar material extra | ✅ | ✅ | ❌ |
| Marcar extra como comprado | ✅ | ❌ | ✅ |
| **CUSTOS** |
| Visualizar custo total | ✅ | ✅ | ✅ |
| Visualizar custos detalhados | ✅ | ✅ | ✅ |
| Editar valores | ✅ | ❌ | ❌ |
| **CRONOGRAMA** |
| Visualizar cronograma | ✅ | ✅ | ✅ |
| Editar cronograma | ✅ | ❌ | ❌ |
| **ATRASOS** |
| Visualizar atrasos | ✅ | ✅ | ✅ |
| Registrar atraso | ✅ | ❌ | ✅ |
| Resolver atraso | ✅ | ❌ | ✅ |
| **PROGRESSO** |
| Visualizar progresso | ✅ | ✅ | ✅ |
| Afetar progresso (marcar instalado) | ✅ | ❌ | ✅ |
| **WORKSPACE** |
| Gerar código workspace | ✅ | ❌ | ❌ |
| Visualizar código | ✅ | ✅ | ✅ |
| Visualizar equipe | ✅ | ✅ | ✅ |

## Fluxos de Trabalho por Papel

### 🏗️ ARQUITETO - O Planejador

#### Responsabilidades Principais
1. **Planejamento Inicial**
   - Criar projetos com informações básicas
   - Definir metragem e prazo estimado
   - Gerar código de workspace para equipe

2. **Gestão de Materiais**
   - Adicionar lista completa de materiais necessários
   - Definir valores unitários e totais de cada material
   - Organizar materiais por fase de obra

3. **Controle Financeiro**
   - Visualizar e controlar orçamento total
   - Aprovar ou rejeitar materiais extras solicitados
   - Ajustar valores quando necessário

4. **Supervisão Geral**
   - Acompanhar progresso em tempo real
   - Revisar e resolver atrasos registrados
   - Coordenar com dono da obra e mestre

#### Páginas de Acesso
- ✅ `/` - Home
- ✅ `/nova-obra` - Criar projeto
- ✅ `/obra/:id` - Detalhes (controle total)
- ✅ `/materiais/:id` - Gerenciar materiais
- ✅ `/atrasos/:id` - Gerenciar atrasos
- ✅ `/funcionarios/:id` - Ver solicitações
- ✅ `/perfil` - Ver código e equipe

#### Mensagens que Pode Ver
- ✅ Todas as notificações
- ✅ Solicitações de materiais extras
- ✅ Alertas de atrasos
- ✅ Atualizações de progresso

---

### 💰 DONO DA OBRA - O Financiador

#### Responsabilidades Principais
1. **Controle de Custos**
   - Acompanhar gastos em tempo real
   - Visualizar valor total e por categoria
   - Monitorar materiais comprados vs. instalados

2. **Aprovações Financeiras**
   - Analisar solicitações de materiais extras
   - Aprovar ou rejeitar baseado no orçamento
   - Acompanhar impacto no custo total

3. **Acompanhamento Estratégico**
   - Monitorar progresso geral da obra
   - Verificar se obra está no prazo
   - Analisar eficiência de execução

#### Páginas de Acesso
- ✅ `/` - Home
- ✅ `/obra/:id` - Detalhes (visualização completa)
- ✅ `/perfil` - Ver equipe
- ❌ `/nova-obra` - Não pode criar
- ❌ `/materiais/:id` - Não pode gerenciar
- ❌ `/atrasos/:id` - Só visualização no projeto
- ❌ `/funcionarios/:id` - Não acessa

#### O que Vê de Diferente
- 📊 Foco em custos e aprovações
- 💵 Destaque para impacto financeiro
- ⏰ Alertas quando há materiais extras pendentes
- 📈 Gráficos de execução orçamentária

#### Interações Principais
```
1. Recebe notificação de material extra solicitado
   ↓
2. Analisa custo e justificativa
   ↓
3. Aprova ou rejeita
   ↓
4. Se aprovado: custo é adicionado ao total
```

---

### 🔨 MESTRE DE OBRAS - O Executor

#### Responsabilidades Principais
1. **Execução Diária**
   - Marcar materiais como comprados
   - Marcar materiais como instalados
   - Atualizar status em campo

2. **Gestão de Necessidades**
   - Identificar materiais extras necessários
   - Solicitar aprovação para compras adicionais
   - Justificar necessidades

3. **Controle de Problemas**
   - Registrar atrasos e suas causas
   - Documentar problemas em campo
   - Atualizar quando problemas forem resolvidos

4. **Acompanhamento de Cronograma**
   - Seguir ordem de uso dos materiais
   - Alertar sobre possíveis atrasos
   - Manter equipe informada

#### Páginas de Acesso
- ✅ `/` - Home
- ✅ `/obra/:id` - Detalhes (foco em execução)
- ✅ `/funcionarios/:id` - Solicitar materiais
- ✅ `/atrasos/:id` - Registrar atrasos
- ✅ `/perfil` - Ver equipe
- ❌ `/nova-obra` - Não pode criar
- ❌ `/materiais/:id` - Não pode gerenciar

#### O que Vê de Diferente
- 🛠️ Botões de ação (comprado/instalado) em destaque
- 📋 Cronograma organizado por dia de uso
- ⚠️ Alertas de materiais que deveriam ter sido usados
- ➕ Formulário simplificado para solicitar extras

#### Interações Principais
```
FLUXO DE COMPRA
1. Vê lista de materiais
   ↓
2. Compra material
   ↓
3. Marca como "Comprado" no app
   ↓
4. Instala material
   ↓
5. Marca como "Instalado"
   ↓
6. Progresso atualiza automaticamente

FLUXO DE MATERIAL EXTRA
1. Identifica necessidade em campo
   ↓
2. Acessa "Área dos Funcionários"
   ↓
3. Preenche formulário com:
      - Nome do material
      - Quantidade
      - Unidade
      - Valor estimado
   ↓
4. Solicita (nome automático)
   ↓
5. Aguarda aprovação
   ↓
6. Após aprovação, marca como comprado
```

---

## Casos de Uso Detalhados

### Caso 1: Início de um Novo Projeto

**Dia 1 - Manhã**
```
ARQUITETO (Carlos)
↓
1. Login no sistema
2. Cria projeto "Residência Família Silva"
   - 150m²
   - 180 dias
   - Tipo: Casa
3. Acessa "Gerenciar Materiais"
4. Adiciona todos os materiais necessários:
   - Fundação: Concreto, Ferragem, etc.
   - Estrutura: Vigas, Pilares, etc.
   - Acabamento: Pisos, Pintura, etc.
5. Define valores para cada material
6. Vai em "Perfil" e copia código: XYZ789
```

**Dia 1 - Tarde**
```
DONO DA OBRA (Maria)
↓
1. Recebe código XYZ789 do arquiteto
2. Faz cadastro com o código
3. Login e vê o projeto
4. Analisa custo total: R$ 180.000
5. Aprova o orçamento

MESTRE DE OBRAS (João)
↓
1. Recebe código XYZ789 do arquiteto
2. Faz cadastro com o código
3. Login e vê o projeto
4. Visualiza cronograma e materiais
5. Prepara lista de compras
```

### Caso 2: Execução - Compra de Materiais

**Semana 1**
```
MESTRE (João)
↓
1. Compra concreto para fundação
2. Acessa projeto no app
3. Encontra "Concreto - 15m³"
4. Clica em "Marcar Comprado"
5. Sistema registra data/hora

DONO (Maria)
↓
1. Recebe notificação (futuramente)
2. Vê que concreto foi comprado
3. Acompanha desembolso
```

### Caso 3: Material Extra Necessário

**Semana 4**
```
MESTRE (João) - Em campo
↓
1. Identifica problema: falta impermeabilizante
2. Abre app → Projeto → "Área dos Funcionários"
3. Preenche:
   - Material: Impermeabilizante
   - Quantidade: 20
   - Unidade: kg
   - Valor: R$ 45/kg
   - Total automático: R$ 900
4. Clica em "Solicitar"
5. Sistema registra com nome "João Ferreira"

DONO (Maria) ou ARQUITETO (Carlos)
↓
1. Vê notificação de solicitação
2. Acessa Projeto → Aba "Extras"
3. Vê solicitação pendente (borda amarela)
4. Analisa: "Precisa mesmo?"
5. Clica em "Aprovar"
6. Custo total atualiza: R$ 180.900

MESTRE (João)
↓
1. Vê aprovação no app
2. Compra material
3. Marca como "Comprado"
```

### Caso 4: Registro de Atraso

**Semana 8**
```
MESTRE (João)
↓
1. Chuvas atrasaram concretagem
2. Acessa Projeto → Botão de alerta (⚠️)
3. Clica em "+ Registrar Atraso"
4. Seleciona: "Laje 1º Pavimento"
5. Motivo: "Clima"
6. Descrição: "Chuvas fortes últimos 3 dias"
7. Dias de atraso: 3
8. Salva registro

ARQUITETO (Carlos)
↓
1. Vê alerta vermelho no projeto (badge com "1")
2. Acessa gestão de atrasos
3. Analisa impacto no cronograma
4. Quando resolver, marca como "Resolvido"
```

## Diferenças Visuais por Usuário

### Tela de Detalhes do Projeto

**ARQUITETO vê:**
```
[Gerenciar Materiais] [Botão de Edição]
Custo Total: R$ 180.900
  - Materiais Base: R$ 180.000
  - Extras Aprovados: R$ 900

[Materiais]
  ✅ Pode adicionar/editar/remover
  ✅ Pode marcar comprado/instalado

[Extras]
  ✅ Botão "Aprovar/Rejeitar"
  ✅ Vê todos os extras
```

**DONO DA OBRA vê:**
```
[Visualizar] [Nenhum botão de edição]
Custo Total: R$ 180.900
  - Materiais Base: R$ 180.000
  - Extras Aprovados: R$ 900

[Materiais]
  👁️ Só visualização (sem botões)

[Extras]
  ✅ Botão "Aprovar/Rejeitar"
  💰 Destaque no valor total
```

**MESTRE DE OBRAS vê:**
```
[Solicitar Materiais] [Botão de Ação]
Custo Total: R$ 180.900

[Materiais]
  ✅ Botões "Marcar Comprado/Instalado"
  ❌ Não vê botão de gerenciar

[Extras]
  ✅ Pode solicitar novos
  ⏳ Vê status: Aguardando/Aprovado
```

## Mensagens de Feedback

### Quando Usuário Tenta Ação Sem Permissão

```javascript
// DONO tentando criar projeto
"Apenas arquitetos podem criar novos projetos."

// MESTRE tentando editar material
"Apenas o arquiteto pode gerenciar a lista de materiais."

// MESTRE tentando aprovar extra
"Aguardando aprovação do arquiteto ou dono da obra."

// DONO tentando marcar instalação
"Apenas o mestre de obras pode atualizar o status de instalação."
```

## Resumo de Integrações

```
ARQUITETO ← → DONO DA OBRA
    ↓           ↓
    → MESTRE DE OBRAS ←

Fluxo de Informação:
1. Arquiteto cria e planeja
2. Todos três colaboram na execução
3. Mestre atualiza status
4. Dono aprova extras
5. Arquiteto supervisiona e ajusta
```

Este sistema garante que cada membro da equipe tenha exatamente as ferramentas e permissões necessárias para suas responsabilidades, sem sobrecarga de funcionalidades irrelevantes.
