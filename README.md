# d-trainer

Учебный хаб: тренажёры и справочники по разным дисциплинам в одном приложении.

**Предметы:**
- **ГМССБ** (`/subjects/gmdss/`) — 179 вопросов, 6 режимов тренировки, статистика. Перенесено из [Emulator_Afonina](https://github.com/dadyrole/Emulator_Afonina).
- **ТКС** (`/subjects/tks/`) — 64 вопроса к зачёту по дисциплине «Телекоммуникационные системы». FAQ с поиском. Перенесено из [telekeki](https://github.com/dadyrole/telekeki).

## Локально

```
npm install
npm run dev
```

Открой http://localhost:3000

## Сборка

```
npm run build
```

Статика будет в `./out`. При `GITHUB_ACTIONS=1` basePath автоматически подставляется в `/d-trainer` (см. `next.config.ts`).

## Деплой

Push в `main` → GitHub Actions workflow `.github/workflows/deploy.yml` → Pages. Сайт: https://dadyrole.github.io/d-trainer/
