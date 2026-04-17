# dnw

## Getting started

- clone the repo
- switch to dev branch
- create a account in Supabase and join DnW project (need to get inivited, ask @tim)
- in the main folder (root): make `npm run install-all`

#### BACKEND

- go into backend folder
- make `npm install`
- create `.env` from `env.template` and add supabase connection string (replace placeholder)
- make `npx drizzle-kit generate` and `npx drizzle-kit migrate` (migrate can fail but thats ok)
- make `npm run dev`
- got to `localhost:3000`, you should see Data for one User

#### FRONTEND

- go to frontend folder
- make `npm install`
- create `.env` from `.env.template` and add PORT Number
- make `npm run dev`
- go to `localhost:3001`, you should see the login page or dashboard

#### Coding Standards (Prettier & ESLint)

To ensure a consistent codebase and high-quality standards, we use Prettier for styling and ESLint for code logic/quality.

**How to use it:**

- install the VS Code Extensions for Prettier and ESLint
- activate "Enable Editor: Format On Save" in your VS Code settings

When you run git commit, Husky will automatically run Prettier and ESLint on your changed files.

If Prettier finds styling issues, it will fix them automatically before committing.

If ESLint finds logic errors that cannot be fixed automatically, the commit will be blocked so you can fix them.

**Manual Commands (Run from Root):**

- format the entire project according to our rules: `npm run format`
- run a full check for code quality and logic errors across all folders: `npm run lint`

you are finished :)
