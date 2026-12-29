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
