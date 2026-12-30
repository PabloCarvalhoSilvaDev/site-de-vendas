# Registro de Decisões do Projeto (ADRs)

Este documento registra as principais decisões técnicas, arquiteturais e de produto tomadas durante o desenvolvimento deste projeto de portfólio. O objetivo é documentar o **porquê** de cada escolha, as alternativas avaliadas e os trade-offs assumidos.

---

## Modelo para novas decisões

```markdown
## [NNN] Título curto da decisão

- **Data:** AAAA-MM-DD
- **Status:** Aceita | Em discussão | Substituída por [NNN]

### Contexto
Qual problema ou necessidade motivou esta decisão?

### Decisão
O que foi decidido fazer?

### Alternativas consideradas
- **Opção A:** Por que foi descartada ou não escolhida.
- **Opção B:** Por que foi descartada ou não escolhida.

### Consequências
Quais são os impactos positivos, negativos ou limitações dessa escolha?
```

---

## [001] Adoção de registro de decisões (ADR) no repositório

- **Data:** 2026-12-28
- **Status:** Aceita

### Contexto
Este projeto faz parte do meu portfólio. Além do código-fonte, é importante demonstrar raciocínio técnico, clareza na comunicação e critério na escolha de ferramentas e padrões.

### Decisão
Manter um arquivo `DECISOES.md` na raiz do repositório utilizando o formato simplificado de *Architecture Decision Records* (ADR) em português.

### Alternativas consideradas
- **Anotar apenas no `README.md`:** Deixaria o README muito extenso e misturaria instruções de uso com histórico de arquitetura.
- **Criar uma pasta `docs/adr/` com um arquivo por decisão:** Útil para projetos muito grandes, mas adiciona fricção desnecessária para um projeto de portfólio neste momento.

### Consequências
- **Positivas:** Histórico centralizado, fácil de ler no GitHub e rápido de atualizar conforme o projeto evolui.
- **Negativas:** Se o número de decisões crescer muito no futuro, pode ser necessário migrar para arquivos separados em `docs/adr/`.

---

## [002] Criação de layout reutilizável para telas de autenticação

- **Data:** 2026-12-29
- **Status:** Aceita

### Contexto
As telas de autenticação (como login, cadastro e recuperação de senha) compartilham a mesma estrutura visual: logo da marca e um card centralizado contendo um formulário, sem o shell principal (`Principal`) da aplicação.

### Decisão
Criar o componente reutilizável `LayoutAutenticacao` em `src/app/shared/layout-autenticacao/`, utilizando projeção de conteúdo (`<ng-content />`) dentro de um `p-card` do PrimeNG e inputs (`nomeMarca`, `titulo`, `subtitulo`) para customização.

### Alternativas consideradas
- **Duplicar a estrutura HTML/CSS em cada tela de autenticação:** Mais rápido no início, mas gera repetição de código e dificulta manter consistência visual.
- **Usar uma rota pai exclusiva no `app.routes.ts` com `<router-outlet />`:** Funciona bem, mas exige configuração extra de rotas filhas para passar `titulo` e `subtitulo` dinamicamente.

### Consequências
- **Positivas:** Otimiza o desenvolvimento de novas telas de autenticação, garante consistência visual e mantém o código DRY.
- **Negativas:** Cada tela de autenticação precisa importar e envolver seu conteúdo com `<app-layout-autenticacao>`.

---

## [003] Organização de features por domínio (`autenticacao`, `administrador`, `cliente`)

- **Data:** 2026-12-29
- **Status:** Aceita

### Contexto
Com o aumento do número de telas (login, criar conta, esqueci a senha, nova senha) e a previsão de áreas distintas para administrador e cliente, manter todas as pastas soltas diretamente em `src/app/features/` dificultaria a navegação e a manutenção.

### Decisão
Agrupar as features por domínio dentro de `src/app/features/`, iniciando com `src/app/features/autenticacao/` para reunir `login`, `criar-conta`, `esqueci-senha` e `nova-senha`, e seguindo o mesmo padrão futuramente para `administrador/` e `cliente/`.

### Alternativas consideradas
- **Manter todas as telas no mesmo nível em `src/app/features/`:** Simples no começo, mas gera poluição visual quando o projeto cresce.
- **Organizar por tipo técnico (`components/`, `pages/`, `services/`):** Quebra a coesão por domínio e contraria o padrão *feature-first* adotado no projeto.

### Consequências
- **Positivas:** Melhor legibilidade, escalabilidade e separação clara entre fluxos de autenticação, área do administrador e área do cliente.
- **Negativas:** Caminhos de importação relativos para `shared/` ganham um nível a mais (`../../../shared/...`).

---

## [004] Separação de rotas por domínio com `loadChildren`

- **Data:** 2026-12-29
- **Status:** Aceita

### Contexto
Com a organização das features por domínio (`autenticacao`, `administrador`, `cliente`), concentrar todas as rotas diretamente no `app.routes.ts` faria o arquivo crescer demais e dificultaria a aplicação de guards por área.

### Decisão
Criar um arquivo `<dominio>.routes.ts` dentro de cada domínio (iniciando com `src/app/features/autenticacao/autenticacao.routes.ts`) e carregá-lo no `app.routes.ts` via `loadChildren`.

### Alternativas consideradas
- **Manter todas as rotas com `loadComponent` direto no `app.routes.ts`:** Funciona para poucas telas, mas mistura rotas de domínios diferentes e obriga repetir guards em cada rota individual.

### Consequências
- **Positivas:** `app.routes.ts` enxuto, facilidade para aplicar guards e providers por domínio inteiro, lazy loading por área e melhor escalabilidade.
- **Negativas:** Mais arquivos `.routes.ts` para manter, um salto extra ao localizar rotas e necessidade de atenção à ordem no `app.routes.ts` quando houver múltiplos `path: ''` antes do fallback `**`.

---

## [005] Múltiplos perfis por usuário e escolha de área após login

- **Data:** 2026-12-29
- **Status:** Aceita

### Contexto
No modelo de dados do projeto, os perfis ficam em uma tabela separada associada aos usuários. Um usuário administrador também possui o perfil de cliente, enquanto um usuário cliente possui apenas o perfil de cliente.

### Decisão
Utilizar uma lista de perfis (`perfis: PerfilUsuario[]`) no `AutenticacaoService` e prever uma tela de seleção de área após o login para usuários que possuam ambos os perfis (`administrador` e `cliente`), redirecionando usuários com perfil único diretamente para sua área.

### Alternativas consideradas
- **Ter apenas um campo `perfil` único por usuário:** Impediria que o administrador navegasse e testasse a experiência de cliente com a mesma conta.
- **Criar telas de login separadas para admin e cliente:** Duplicaria o fluxo de autenticação sem necessidade.

### Consequências
- **Positivas:** Fluxo unificado de login, flexibilidade para múltiplos perfis por usuário e melhor experiência para administradores que também compram/acessam como clientes.
- **Negativas:** Exige uma tela intermediária de seleção de área quando `perfis().length > 1`.
