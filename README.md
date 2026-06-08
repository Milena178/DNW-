
# DnW

This is GitLab Repo for our semester project 


## Run Locally

Clone the project

```bash
  git clone git@gitlab.bht-berlin.de:project_bachelor/ss26/dnw/dnw.git
```

Go to the project directory

```bash
  cd dnw
```

Install dependencies for all folders

```bash
  npm install
  npm run install:all
```

### Backend

Go into the backend folder and setup the `.env` file. 

[!note]
You need to add the databaselink for supabase to make the migration

Afterwards make a migration with drizzle-kit

```bash
  npx drizzle-kit migrate
```

Now you can start the dev instance

```bash
  npm run dev
```

For more infos about the accessible API routes visit the [OpenAPI Docs](http://localhost:3000/docs)

### Supabase Storage Setup
For avatar uploads to work, you need to create a storage bucket in your Supabase project:

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Navigate to **Storage** in the left sidebar
3. Click **New Bucket**
4. Create the following buckets and name them exactly:
   - `avatars` (enable **Public Bucket**)
   - `campaign-images` (enable **Public Bucket**)

Then add the following to your backend `.env`:

| Variable | Where to find it |
|---|---|
| `SUPABASE_URL` | Project Overview → under your Project Name → **Project URL** |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Settings → API Keys → Legacy anon, service_role API keys → **service_role secret** |


### Frontend

Go into the frontend folder and setup the `.env` file. 

Now you can start the dev instance

```bash
  npm run dev
```

The standard adress for the frontend is `http://localhost:3001`


## Formatting and Code Rules

We use EsLint and Prettier for a generalized code standard. To check your code you can use the following commands inside root:

```bash
  npm run format:check
  npm run lint
```

If you want to automatically fix errors use the following commands

```bash
  npm run format
  npm run lint:fix
```


## Environment Variables

To run this project, you will need to add Environment variables to the backend and frontend. In each folder there is a `env.template`. Please copy this file and rename it to `.env`.

[!WARNING]
Some variables are set with placeholders `<...>`. You have to replace them with correct values


## Authors

- [@Adina](https://gitlab.bht-berlin.de/adme5466)
- [@Carina](https://gitlab.bht-berlin.de/caja3431)
- [@Johanna](https://gitlab.bht-berlin.de/jome4362)
- [@Tim](https://gitlab.bht-berlin.de/tiwe4735)
- [@Stefanie](https://gitlab.bht-berlin.de/s93192)
- [@Milena](https://gitlab.bht-berlin.de/mima4784)
## License

[MIT](https://choosealicense.com/licenses/mit/)

