# Indus Admin V2 — Next.js migration
This separate project migrates the V1 photo-upload frontend into Next.js App Router, React/TypeScript layout and Tailwind 4 tooling. The existing tested DOM-based content engine remains JavaScript to preserve behavior; full React component refactoring is not complete. Existing CSS is retained and Tailwind preflight is deliberately not imported to avoid changing the approved design.

## Windows
Stop the old admin server (Ctrl+C in its own terminal). Extract this ZIP to Downloads, then open `indus-admin-nextjs` in VS Code. Run `npm.cmd install`, `npm.cmd test`, `npm.cmd run build`, then `npm.cmd run dev`. Open http://localhost:3005. If the port is busy, identify its owner rather than stopping unrelated processes. Node 20.9+ is required for Next 16.

Optional: before installing, run `npm.cmd run match-stack -- "C:\path\to\public-website"` to copy dependency ranges from the public project's package.json. This is not a lockfile match; compare installed versions afterward. Only the admin manifest is written.

## Data and limitations
Export the V1 JSON backup before switching. The localStorage key remains `indus-admin-v1`, so the same browser and exact origin can reuse prior records. If records are missing, use Settings > Backup & Restore and import your backup. Never clear the old browser data before verifying the export. Photos still use local storage, not Supabase. No live public changes, authentication, email delivery, or real SEO publishing yet. Do not deploy publicly as an authenticated CMS. The exact public site source was not available. Dependency installation and production build could not be performed in the creation environment; npm registry was unreachable. Syntax validation only. Use the Windows steps above to verify.
