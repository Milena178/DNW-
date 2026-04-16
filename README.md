# dnw

## Getting started

- clone the repo
- switch to dev branch

#### BACKEND

- go into backend folder
- make `npm install`
- create `.env` from `env.template` and add supabase connection string
- make `npx drizzle-kit generate && npx drizzle-kit migrate`
- make `npm run dev`
- got to `localhost:3000`, you should see one User
- you are finished :)

#### FRONTEND

- go to frontend folder
- make npm install
- create `.env` from `.env.template` and add a PORT Number (e.g. 3001)
- make `npm run dev`
- go to `localhost:<PORT>`, you should see the login page or dashboard

you are finished :)
