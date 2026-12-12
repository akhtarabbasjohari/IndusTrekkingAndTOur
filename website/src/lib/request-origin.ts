import { siteOrigin } from './cms/site-origin';

export function isAllowedOrigin(request: Request): boolean {
    const origin = request.headers.get('origin');

    if (!origin || origin === 'null') return false;
    if (request.headers.get('sec-fetch-site') === 'cross-site') return false;

    const allowed = new Set<string>();
    const configured = siteOrigin(process.env.INDUS_SITE_URL?.trim());

    if (configured) allowed.add(configured.origin);

    if (process.env.NODE_ENV !== 'production') {
        allowed.add('http://localhost:3000');
        allowed.add('http://127.0.0.1:3000');
    }

    return allowed.has(origin);
}