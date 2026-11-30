# GradeLite

GPA calculator for **RGUKT** students. Pick your branch and semester, enter letter grades, get a weighted GPA.

**Live:** [gradelite.sreecharandesu.in](https://gradelite.sreecharandesu.in)

## Grade → points

Same mapping as the grade dropdowns in the app (`public/index.html`) and the breakdown in `public/js/script.js`:

| Grade | Points |
| ----- | ------ |
| Ex    | 10     |
| A     | 9      |
| B     | 8      |
| C     | 7      |
| D     | 6      |
| E     | 5      |
| F     | any other point value (display only; not in the dropdown) |

GPA is credit-weighted:

```
GPA = Σ (grade points × credits) / Σ credits
```

## Features

- Branch + year + semester → subject list with credits
- Input validation before calculate
- Syllabus PDFs under `public/syllabus`
- Optional result save via Express + MongoDB (`api/submit.js`)

## Stack

HTML, CSS, vanilla JS · Express · MongoDB (Mongoose) · Vercel

## Run locally

```bash
npm install
cp .env.example .env   # set MONGODB_URI
npm start              # http://localhost:3000
```

## Tests

Uses Node’s built-in test runner (`node:test`). No extra test deps.

```bash
npm test
```

## License

[CC0 1.0 Universal](LICENSE) — public domain dedication.
