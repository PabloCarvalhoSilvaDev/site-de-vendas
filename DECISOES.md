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
