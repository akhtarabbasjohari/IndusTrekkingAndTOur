# Indus Trekking & Tours Pakistan

This repository contains the public website and the administration dashboard for Indus Trekking & Tours Pakistan. They are separate Next.js applications with independent dependencies, development servers, and deployments.

## Repository layout

| Directory | Application | Local URL |
| --- | --- | --- |
| `website/` | Public website | `http://localhost:3000` |
| `admin/` | Admin dashboard | `http://localhost:3005` |

Both applications connect to the existing Supabase backend. Keep their configuration and deployments separate.

## Requirements

- Node.js 22
- npm

Install dependencies separately in each application:

```powershell
npm ci --prefix website
npm ci --prefix admin
```

## Run locally

Start the public website:

```powershell
npm run dev --prefix website
```

Start the admin dashboard in a separate terminal:

```powershell
npm run dev --prefix admin
```

Set each application's required environment variables in its own local environment file or deployment settings. Do not commit credentials or secrets.

## Validate changes

Run the admin checks and production build:

```powershell
npm test --prefix admin
npm run build --prefix admin
```

Run the public website lint and production build:

```powershell
npm run lint --prefix website
npm run build --prefix website
```

The admin build uses Next.js with Webpack. The website build also runs its configured content-summary and image-optimization prebuild steps.

## Deployment

Deploy each application independently using its directory (`admin` or `website`) as the project root. Keep the existing Node.js 22 runtime, environment variables, and Next.js output settings for each deployment; Next.js writes build output to `.next` by default.
