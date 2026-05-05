# matrix-task-manager

Gerenciador de tarefas inteligente que utiliza os quatro quadrantes de Eisenhower para aumentar a produtividade.

## Stack

- **Angular 21** — standalone components, TypeScript strict
- **Angular Signals** — gerenciamento de estado reativo sem RxJS
- **Angular CDK** — drag-and-drop entre quadrantes
- **Angular Material + Tailwind CSS** — UI moderna e minimalista
- **LocalStorage** — persistência local sem backend

## Funcionalidades

- Matriz 2×2: **Fazer**, **Agendar**, **Delegar**, **Eliminar**
- Criar tarefas (título, descrição, data limite, prioridade)
- Arrastar e soltar tarefas entre quadrantes
- Persistência automática no navegador

## Como rodar

```bash
npm install
ng serve
```

Acesse `http://localhost:4200`.

## Build

```bash
ng build        # produção → dist/
ng test         # testes unitários
ng lint         # ESLint
```

## Spec-Driven Development

Este projeto usa [Spec Kit](https://github.com/github/spec-kit). Use os slash commands no Copilot Chat para guiar o desenvolvimento:

| Comando | Descrição |
|---|---|
| `/speckit.constitution` | Define os princípios do projeto |
| `/speckit.specify` | Descreve o que construir |
| `/speckit.plan` | Cria o plano técnico |
| `/speckit.tasks` | Gera lista de tarefas acionáveis |
| `/speckit.implement` | Executa a implementação |
