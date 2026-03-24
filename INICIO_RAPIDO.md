# 🚀 Início Rápido - 3 Passos

## Passo 1: Criar Arquiteto (1 minuto)

1. Abra o navegador em `/cadastro`
2. Clique em **"Arquiteto"**
3. Preencha:
   ```
   Nome: Carlos Silva
   Email: arquiteto@teste.com
   Senha: 123456
   ```
4. Clique em **"Criar Conta"**
5. **IMPORTANTE:** Anote o código que aparece (algo como `ABC123`)

## Passo 2: Criar Dono da Obra (1 minuto)

1. Clique em **"Sair da Conta"** (botão vermelho no perfil)
2. Vá para `/cadastro`
3. Clique em **"Dono da Obra"**
4. Preencha:
   ```
   Nome: Maria Santos
   Email: dono@teste.com
   Senha: 123456
   Código: [Cole o código do Passo 1]
   ```
5. Clique em **"Criar Conta"**

## Passo 3: Criar Projeto (2 minutos)

1. Faça logout (se necessário)
2. Faça login como arquiteto:
   ```
   Tipo: Arquiteto
   Email: arquiteto@teste.com
   Senha: 123456
   ```
3. Clique no botão **"+"** (canto inferior direito)
4. Preencha:
   ```
   Nome: Casa da Praia
   Área: 120 m²
   Dias: 180
   Tipo: Casa
   ```
5. Clique em **"Criar Obra"**
6. Clique em **"Gerenciar Materiais"**
7. Adicione alguns materiais:
   ```
   Material 1:
   - Nome: Concreto
   - Quantidade: 15
   - Unidade: m³
   - Valor Total: 12000
   - Fase: Fundação

   Material 2:
   - Nome: Cerâmica
   - Quantidade: 120
   - Unidade: m²
   - Valor Total: 8400
   - Fase: Acabamento
   ```

## ✅ Pronto! Agora teste:

### Como Arquiteto
- Ver custos totais
- Gerenciar materiais
- Visualizar cronograma

### Como Dono da Obra
1. Faça logout
2. Login: `dono@teste.com` / `123456`
3. Veja o projeto aparecer
4. Explore os custos e progresso

### Criar Mestre de Obras (Opcional)
1. Logout
2. Vá para `/cadastro`
3. Selecione "Mestre de Obras"
4. Use o mesmo código `ABC123`
5. Email: `mestre@teste.com` / Senha: `123456`
6. Teste marcar materiais como comprados/instalados

## 🎯 Fluxo Completo em 5 minutos

```
00:00 → Criar Arquiteto (ABC123)
00:30 → Criar Dono
01:00 → Login Arquiteto
01:30 → Criar Projeto
02:00 → Adicionar Materiais
03:00 → Logout
03:10 → Login Dono
03:30 → Ver Projeto
04:00 → Criar Mestre
04:30 → Login Mestre
05:00 → Marcar Materiais
```

## 💡 Dicas Rápidas

### Ver o Código do Workspace
Arquiteto → Ícone de usuário (topo direito) → Página de Perfil

### Copiar o Código
Clique no ícone de copiar ao lado do código

### Resetar Tudo
Console do navegador:
```javascript
localStorage.clear();
location.reload();
```

### Testar Materiais Extras
1. Login como Mestre
2. Projeto → Botão "Usuários" (laranja)
3. Solicite um material
4. Login como Dono ou Arquiteto
5. Projeto → Aba "Extras"
6. Aprove o material

### Visualizar Progresso
- Progresso é calculado automaticamente
- 60% baseado em materiais instalados
- 40% baseado em dias decorridos

## ⚡ Atalhos de Teclado

Não implementado ainda, mas sugerido:
- `Ctrl + N` → Nova obra (se arquiteto)
- `Ctrl + P` → Ver perfil
- `Ctrl + L` → Logout
- `Escape` → Fechar modais

## 🔍 Solução de Problemas

### "Projeto não encontrado"
→ Certifique-se de usar o mesmo código em todas as contas

### "Este email já está cadastrado"
→ Use outro email ou limpe o localStorage

### "Código inválido"
→ Verifique se copiou corretamente (6 caracteres)

### Não consigo criar projeto
→ Apenas arquiteto pode criar. Faça login com conta de arquiteto.

### Não vejo botões de ação
→ Verifique seu perfil. Cada perfil tem permissões diferentes.

## 📱 Próximos Passos

Depois de testar o básico:
1. Leia `PERMISSOES_DETALHADAS.md` para entender tudo
2. Siga `USUARIOS_TESTE.md` para testes completos
3. Consulte `SISTEMA_AUTH.md` para documentação técnica

---

**Tempo total de setup: ~5 minutos** ⏱️

Divirta-se testando! 🎉
