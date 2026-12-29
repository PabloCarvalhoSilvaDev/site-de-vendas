---
trigger: always_on
description: Padrões Angular PROIBIDOS neste repositório — o Agent NUNCA deve gerar ou reintroduzir estes itens.
---

# Angular — proibido (sempre)

Ao **criar ou editar** código neste projeto, **NUNCA** use o que está abaixo. Se o usuário pedir explicitamente, recuse e proponha a alternativa moderna.

## Templates (HTML)

| Proibido | Use em vez disso |
| -------- | ---------------- |
| `ngClass`, `[ngClass]`, `NgClass` | `[class.nome]="condição"` ou `[class]="mapaDeClasses"` |
| `ngStyle`, `[ngStyle]`, `NgStyle` | `[style.prop]="valor"` ou `[style]="objeto"` |
| `*ngIf`, `*ngFor`, `*ngSwitch` | `@if`, `@for` (com `track`), `@switch` |

## Estilos (CSS/SCSS)

| Proibido | Use em vez disso |
| -------- | ---------------- |
| `::ng-deep`, `/deep/`, `>>>` | `input()` no filho, `host` no `@Component`, CSS custom properties (`--token`) no wrapper |

Não estilize DOM interno de componente filho a partir do CSS do pai.

## TypeScript — host

| Proibido | Permitido (moderno) |
| -------- | ------------------- |
| `@HostBinding`, `@HostListener` | Propriedade `host: { … }` no `@Component` / `@Directive` |

Exemplo:

```typescript
@Component({
  host: {
    class: 'app-card',
    '(click)': 'onClick()',
    '[attr.aria-expanded]': 'expanded()',
  },
})
```

## Outros (código novo)

- `NgModule` em feature nova
- `standalone: true` explícito no decorator (padrão implícito no Angular 20+)
- `signal.mutate()` — use `set` / `update`

Regras completas de arquitetura: veja `angular-20.md` (ativada automaticamente para arquivos `.ts`, `.html`, `.scss` e `.css`).
