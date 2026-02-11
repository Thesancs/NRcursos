 # PRD — Plataforma de Cursos NR (MVP Simplificado)

## 1. Visão Geral

Plataforma web para hospedagem de cursos como NR10, NR35 e similares.

O sistema permite:
- Admin publicar cursos e aulas
- Alunos autenticados acessarem todos os cursos publicados
- Vídeos hospedados no YouTube (modo Unlisted)

Este documento descreve exclusivamente o MVP inicial.

---

## 2. Objetivo do Produto

Criar uma plataforma:

- Simples
- Funcional
- Segura o suficiente para cliente pequeno
- De baixo custo
- Rápida de implementar

---

## 3. Escopo do MVP

### Incluído

- Login de aluno via magic link (email)
- Cadastro automático de perfil
- Painel admin protegido por senha mestra
- CRUD de cursos
- CRUD de aulas
- Controle de publicação (publicado / não publicado)
- RLS ativado no banco
- Exibição de vídeos via embed do YouTube

### Não Incluído

- Matrículas individuais
- Controle de acesso por curso
- Sistema de pagamento
- Certificados
- Controle de progresso
- Multi-admin
- Logs avançados
- DRM ou proteção de download

---

## 4. Tipos de Usuário

### 4.1 Admin

Acesso:
/admin

yaml
Copiar código

Proteção:
- Senha mestra via variável de ambiente
- Sessão armazenada em cookie httpOnly

Permissões:
- Criar curso
- Editar curso
- Publicar/despublicar curso
- Criar aula
- Editar aula
- Excluir curso ou aula

---

### 4.2 Aluno

Login:
- Nome + email
- Magic link (Supabase Auth)

Permissões:
- Visualizar todos os cursos publicados
- Assistir aulas de cursos publicados

---

## 5. Fluxos do Sistema

### 5.1 Fluxo do Admin

1. Acessa `/admin/login`
2. Insere senha mestra
3. Sistema valida senha
4. Cookie `admin_session` é criado
5. Admin acessa dashboard
6. Admin cria curso
7. Admin marca curso como publicado
8. Admin adiciona aulas com ID do YouTube

---

### 5.2 Fluxo do Aluno

1. Acessa plataforma
2. Insere nome + email
3. Recebe magic link
4. Acessa área do aluno
5. Visualiza lista de cursos publicados
6. Entra no curso
7. Assiste aulas via embed do YouTube

---

## 6. Requisitos Funcionais

### RF-01 — Autenticação do Aluno
Sistema deve permitir login via magic link.

### RF-02 — Criação Automática de Perfil
Ao primeiro login, deve ser criado registro na tabela `profiles`.

### RF-03 — Criação de Curso
Admin pode criar curso contendo:
- Título
- Status de publicação

### RF-04 — Criação de Aula
Admin pode criar aula contendo:
- Título
- ID do vídeo do YouTube

### RF-05 — Listagem de Cursos
Aluno autenticado deve visualizar apenas cursos onde:
is_published = true

yaml
Copiar código

### RF-06 — Visualização de Aulas
Aluno autenticado pode visualizar aulas pertencentes a cursos publicados.

---

## 7. Requisitos Não Funcionais

### RNF-01 — Segurança de Banco
Todas as tabelas devem possuir RLS ativado.

### RNF-02 — Isolamento do Admin
Senha mestra:
- Nunca deve estar exposta no frontend
- Deve estar armazenada como variável de ambiente

### RNF-03 — Service Role
Chave `service_role` nunca deve ser enviada ao client.

### RNF-04 — Proteção de Rotas
Middleware deve proteger todas as rotas iniciadas por:
/admin

yaml
Copiar código

---

## 8. Estrutura de Dados

### profiles
- id (uuid)
- name (text)
- email (text)

### courses
- id (uuid)
- title (text)
- is_published (boolean)

### lessons
- id (uuid)
- course_id (uuid)
- title (text)
- youtube_video_id (text)

---

## 9. Políticas RLS

### Courses — Apenas publicados

```sql
using (is_published = true)
Lessons — Apenas se curso publicado
sql
Copiar código
using (
  exists (
    select 1 from courses
    where courses.id = lessons.course_id
    and courses.is_published = true
  )
)
10. Arquitetura Técnica
Frontend:

Next.js

Backend:

Supabase (Auth + Postgres)

Vídeos:

YouTube (modo Unlisted)

Hospedagem:

Vercel ou similar

11. Riscos Identificados
Compartilhamento de link do YouTube

Vazamento de senha mestra

Ambos aceitáveis para MVP inicial.

12. Métricas de Sucesso
Admin consegue criar curso em menos de 3 minutos

Aluno consegue acessar curso sem dificuldade

Nenhum acesso indevido via manipulação de URL

Banco protegido por RLS

13. Resumo Executivo
Este MVP entrega:

Plataforma funcional

Estrutura simples

Segurança mínima necessária

Baixa complexidade técnica

Base pronta para expansão futura

Projeto focado em validação rápida e entrega objetiva.