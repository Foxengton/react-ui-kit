# Терминал, окружение и пакетный менеджер (КРИТИЧНО)

Проект работает на **Windows (Git Bash)** с пакетным менеджером **pnpm**.

## 1. Строгий запрет на `npm`, `npx` и `yarn`

- **НИКОГДА** не используй `npx`, `npm run`, `npm exec` или `yarn`. Вызов `npx` в этом окружении гарантированно падает с ошибкой `MODULE_NOT_FOUND`.
- Для запуска скриптов из `package.json` используй **только** `pnpm <script>`:
  - `pnpm check` (вместо `npx tsc --noEmit`)
  - `pnpm lint` и `pnpm lint:fix` (вместо `npx eslint` / `npx prettier`)
  - `pnpm test` (вместо `npx vitest`)
  - `pnpm build` (вместо `npx tsup`)
  - `pnpm context` / `pnpm context:dev`
- Для запуска локальных бинарников используй `pnpm exec <bin>` (например, `pnpm exec tsc --noEmit`).

## 2. Правила выполнения команд в терминале

- Терминал Cline **уже открыт в корне репозитория**. Не пиши `cd /g/Programming/... &&` перед командами.
- Выполняй команды по одной, без сложных цепочек `&&` и пайпов `| head`, так как в Windows Git Bash это приводит к обрезке команды в буфере ввода.
- Для чтения файлов и поиска по `node_modules` или `src` используй встроенные инструменты Cline (`read_file`, `search_files`), а не shell-команды `grep` / `cat`.
