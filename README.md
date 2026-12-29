# Request a Quote

A small full stack app for home services in the UAE. A customer posts a job, such as "Fix AC", and sees how many companies have sent a quote for it.

I built it as a skill task for a Junior Full Stack Developer role. All data is made-up sample data.

- **Live app:** https://quote-frontend-teal.vercel.app
- **Live API:** https://quote-backend-alpha.vercel.app/requests

![The list of requests, with search, category filter, sorting and quote counts](docs/list.png)

<img src="docs/form-phone.png" width="280" alt="The form on a phone, with a clear message under each wrong field">

## What was asked, and where to find it

| Requirement | Where |
| --- | --- |
| List of requests, and a form to add one | [`RequestBoard.tsx`](frontend/src/components/RequestBoard.tsx), [`RequestForm.tsx`](frontend/src/components/RequestForm.tsx) |
| API to add, list and filter by category | [`request.routes.ts`](backend/src/requests/request.routes.ts) |
| Tables for requests and quotes | [`schema.prisma`](backend/prisma/schema.prisma) |
| Number of quotes on each request | Counted by the API, shown in the list |
| Clear error messages | [`request.schema.ts`](backend/src/requests/request.schema.ts), shown under each field |
| Works on a phone | Checked at 375 px wide |
| 3 automated tests | [`requests.test.ts`](backend/tests/requests.test.ts) |

**Added beyond the task:** search by title or city, sorting by date, budget or number of quotes, and a short message that confirms a new request.

## Built with

| Part | Tools |
| --- | --- |
| Page (`frontend/`) | Next.js, TypeScript, Tailwind CSS |
| API (`backend/`) | Express, TypeScript, Zod for checking input |
| Database | PostgreSQL on Neon, with Prisma |
| Tests | Vitest and Supertest |
| Hosting | Vercel, one project for the page and one for the API |

## Run it on your computer

You need Node.js 22.13 or newer (version 22, 24 or 26) and an empty PostgreSQL database. A free one from [Neon](https://neon.com) works.

**1. Get the code**

```bash
git clone https://github.com/Faisal-fz/quote-app.git
cd quote-app
```

**2. Start the API**

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and set `DATABASE_URL` to your database address. Then run:

```bash
npx prisma migrate deploy
npm run seed
npm run dev
```

The first command creates the tables and the second adds 8 sample requests. **The seed deletes everything in the database first.** The API now runs on http://localhost:4000.

**3. Start the page** in a second terminal, from the `quote-app` folder

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Run the tests

The tests delete every row, so they need their own database. Create a second one with a name that ends in `_test`, set `TEST_DATABASE_URL` in `backend/.env`, and run:

```bash
cd backend
npm test
```

The tests create the tables themselves, and refuse to run on a database whose name does not end in `_test`. They check that:

1. A valid request is saved and starts with 0 quotes.
2. Wrong input returns every error and saves nothing.
3. The category filter returns only that category, with the right quote count.

## API

| Request | What it does |
| --- | --- |
| `GET /requests` | All requests, newest first, each with its `quoteCount` |
| `GET /requests?category=PLUMBING` | Only that category |
| `POST /requests` | Adds a request |
| `GET /health` | Shows that the API is running |

Categories: `HOME_IMPROVEMENT`, `IT_SERVICES`, `CLEANING`, `MOVING_RELOCATION`, `PLUMBING`, `ELECTRICAL`, `OTHER`. `OTHER` also needs a `customCategory`.

Example body for `POST /requests`:

```json
{
  "title": "Fix AC",
  "category": "ELECTRICAL",
  "budget": 300.5,
  "city": "Dubai"
}
```

Wrong input gets status 400 and one message per field:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "title": "Title is required",
    "budget": "Budget must be greater than zero"
  }
}
```

`backend/requests.http` has 14 ready-made requests for the REST Client extension in VS Code.

## Database

- **Request:** title, category, custom category, budget and city.
- **Quote:** company name and amount. Each quote belongs to one request, and one request can have many quotes.

Quotes come from the sample data, because the task asks only for their count. The count is calculated from the `Quote` table each time, so it cannot get out of step with the real number. Money is stored as an exact decimal, not a floating-point number.

## Decisions, and why

- **The validation rules are in the API.** Anyone can call the API without using the page, so it must check the data itself. The page shows the API's messages, so each rule is written only once.
- **All errors are shown together.** The customer can fix the whole form in one go, and what they typed is kept.
- **The category filter runs in the API. Search and sorting run in the browser,** because the page already has the whole list and the answer is instant.
- **The form has its own page,** although the task describes one page with both. This keeps the list easy to read, especially on a phone. After saving, the customer returns to the list with the new request at the top.
- **Unexpected errors show only a general message.** The details go to the server log, so nothing private reaches the customer.
- **The tests run only on a database whose name ends in `_test`,** because they delete every row.

## Use of AI

**My part:** I designed the backend and the database, and wrote the first version of the API myself: the Express server, the tables, the validation rules, and the routes to add, list and filter requests. I decided what to build, based on the requirements, the customer's experience and keeping the interface clean. I reviewed the code and tried the API by hand with the 14 requests in `backend/requests.http`.

**Where I used AI:** Claude reviewed and improved my API code, and wrote the sample data script, the tests and the page. It also helped me find and fix problems, including during deployment. I used v0 to explore the look of the page.

**Decisions I made along the way:** finishing the backend before starting the page, adding search and sorting, giving the form its own page, and hosting both parts on Vercel.

## What I would improve next

- Load the list in pages, and move search and sorting to the API, so it stays fast with thousands of requests.
- Let companies send quotes through the app.
- Add sign-in and a limit on how often someone can post, because anyone can add a request now.
- Add automated tests for the page. The current tests cover the API.
