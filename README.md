# gradelite

GPA calculator for RGUKT students. Pick your branch and semester, enter grades, get the credit-weighted GPA.

**Live:** https://gradelite.sreecharandesu.in

## Grade points

Same scale as the RGUKT transcript UI in this app:

| Grade | Points |
| --- | --- |
| Ex | 10 |
| A | 9 |
| B | 8 |
| C | 7 |
| D | 6 |
| E | 5 |

Anything else is treated as F (0) in the breakdown. GPA = Σ(points × credits) / Σ(credits).

## How to run

```bash
npm install
cp .env.example .env   # set MONGODB_URI if you want result saving
npm start              # http://localhost:3000
npm test
```

Syllabus PDFs are under `public/syllabus`. Results can be saved through a small Express + MongoDB API (`api/submit.js`).

## Stack

HTML / CSS / vanilla JS · Express · MongoDB (mongoose) · Vercel

## Tests

```bash
npm test
```

Unit tests for grade-point mapping and GPA math (`src/gpa.test.js`).

## License

GNU GPL v3 (see `LICENSE`)
