# Late Desk

Late Desk is a local weekday log. Each workday stores a workload score from 1 to 10 and a yes or no for whether you worked past the stop time you set. `LATE_DAYS` counts the yes marks in that week.

If the count is 3 or more, the week file says: The stop time you set was passed on &lt;n&gt; days. Otherwise it says: Late days this week: &lt;n&gt;. The desk does not diagnose burnout.

The palette is charcoal and amber. A dark/light toggle is in the header. The week page is a five-cell row, Monday to Friday, with amber on the days marked yes.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs passwords, and an httpOnly HS256 JWT in middleware. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users; those refusals are in the server actions.

There is no Redis, no outbound email, no checkout, no file upload, and no live model. Jobs are rows in SQLite.

## Run

```bash
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

`npm run jobs` processes due `LATE_DAYS` rows. The same runner is the **Run the job queue** button on the admin overview and the jobs page.

Copy `.env.example` to `.env` if you need a fresh secret. `JWT_SECRET` must be at least 32 characters. `DATABASE_URL` points at the SQLite file.

## Seed

The seed writes the current Monday-to-Friday for Leah Okonkwo.

- Stop time: 18:00
- Late marks: yes, yes, no, yes, no
- Workload scores: 8, 7, 6, 9, 5
- Average on the week page: 7.0
- Filed line: The stop time you set was passed on 3 days.
- `lateEnabled` is true

## Logins

| Role | Email | Password |
| --- | --- | --- |
| ADMIN | admin@latedesk.test | Admin12345! |
| STAFF | staff@latedesk.test | Staff12345! |
| USER | user@latedesk.test | User12345! |

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
