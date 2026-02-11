# Plano de Refatoração: Luxo Dark & Clean Code

Este plano detalha a transição da plataforma para a estética "Luxo Dark" e a aplicação de padrões de "Clean Code" em todo o sistema, utilizando os agentes especializados do Antigravity Kit.

## 1. ANÁLISE (Discovery)

### Architectural Audit
- **Supabase Clients**: Verificado em `lib/supabase/`. Separação entre `client`, `server` e `admin` está correta, mas as `actions` estão instanciando múltiplos clientes desnecessariamente.
- **Server Actions**: Localizadas em `app/admin/dashboard/actions.ts`. Precisam de melhor tratamento de erros e tipagem mais rigorosa.
- **Middleware**: Gerencia sessão e proteção de rotas corretamente.

### Design Audit (Anti-Safe Harbor)
- **Cliché Purple**: O tema atual usa roxo (`--primary: 263.4 70% 50.4%`), o que viola o "Purple Ban".
- **Geometria**: Usando `rounded-md` padrão. Para "Luxo Dark", precisamos de decisões mais extremas (ou extremamente afiado ou curvatura premium).
- **HUD do Aluno**: Funcional, mas pode ser mais "imersiva".

---

## 2. PLANNING (Task Breakdown)

### Phase 1: Design System (Luxo Dark)
- [ ] Atualizar `globals.css` com paleta Dourado/Preto/Zinco Profundo.
- [ ] Redefinir `radius` para uma estética mais premium (Sharp ou High-Radius).
- [ ] Ajustar tipografia `Outfit` para títulos com maior peso visual.

### Phase 2: Refatoração Clean Code
- [ ] Centralizar lógica de erro nas Server Actions.
- [ ] Padronizar nomes de funções e variáveis via `clean-code` rules.
- [ ] Remover redundâncias na criação de clientes Supabase.

### Phase 3: UI/UX Masterclass
- [ ] Refatorar componentes `Button`, `Card` e `Input`.
- [ ] Aplicar animações de entrada (staggered) no Dashboard.
- [ ] Tornar o Player de Vídeo mais "cinematográfico".

---

## 3. SOLUTIONING (Architecture & Design)

### Design Tokens (Luxo Dark)
| Token | Cor/Valor | Moood |
|-------|-----------|-------|
| Background | #0A0A0A (Rich Black) | Profundidade |
| Card | #121212 (Obsidian) | Camadas |
| Primary (Gold) | #D4AF37 | Elite/Premium |
| Border | #1F1F1F | Sutil |

### Clean Code Patterns
- **Guard Clauses**: Aplicar em todas as validações de formulário.
- **Functional Composition**: Separar lógica de banco de dados da lógica de revalidação de cache.

---

## 4. IMPLEMENTATION (Execution)

### Passo 1: O Coração Estético
**Agente:** `@frontend-specialist`
- Modificar `app/globals.css`.
- Atualizar `components/ui/card.tsx`.

### Passo 2: Lógica de Elite
**Agente:** `@orchestrator` + `@backend-specialist`
- Refatorar `app/admin/dashboard/actions.ts`.
- Validar com `checklist.py`.

### Passo 3: Final Polish
- Aplicar `ux_audit.py` e `accessibility_checker.py`.
