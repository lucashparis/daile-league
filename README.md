# Daily League

[![CI](https://github.com/lucashparis/daile-league/actions/workflows/ci.yml/badge.svg)](https://github.com/lucashparis/daile-league/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Um campeonato de futebol para deixar as dailies do time mais descontraídas. Prova de conceito.

## Funcionalidades

- Sorteio animado da ordem de fala na daily.
- Pontuação pela ordem sorteada: 1º vence (+3), 2º e 3º empatam (+1), os demais perdem.
- Classificação, últimas partidas e cadastro fixo de times.
- Hall da Fama (a tela existe, mas o encerramento de temporada ainda não foi implementado).
- Página pública com botão para copiar o link.

## Stack

React 18, TypeScript, Vite 8, React Router 7, Tailwind CSS 3, sonner e lucide-react.

## Como funciona

Não há back end. Os dados ficam no `localStorage` do navegador, então cada navegador tem o próprio campeonato e o link público não compartilha resultados entre pessoas. Os times iniciais estão em `src/lib/gameData.ts`, junto das regras de pontuação.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `src/pages` | Telas: campeonato, sorteio, hall da fama, times, página pública e 404 |
| `src/components` | Componentes das telas |
| `src/lib` | Dados, regras e utilitários |

## Rodando localmente

Requer Node.js 22.12 ou superior. Não há variáveis de ambiente.

```bash
npm ci
npm run dev
```

Abra http://localhost:8080.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

Não há testes automatizados.

## Licença

[MIT](LICENSE).
