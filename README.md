# dnw

## Getting started

- clone the repo
- switch to dev branch
- create a account in Supabase and join DnW project (need to get inivited, ask @tim)
- 

#### BACKEND

- go into backend folder
- make `npm install`
- create `.env` from `env.template` and add supabase connection string (replace placeholder)
- make `npx drizzle-kit generate` and `npx drizzle-kit migrate` (migrate can fail but thats ok)
- make `npm run dev`
- got to `localhost:3000`, you should see Data for one User

you are finished :)

#### FRONTEND

- go to frontend folder
- make `npm install`
- create `.env` from `.env.template` and add PORT Number
- make `npm run dev`
- go to `localhost:3001`, you should see the login page or dashboard

you are finished :)
