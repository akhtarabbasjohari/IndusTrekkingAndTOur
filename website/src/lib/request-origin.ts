import { siteOrigin } from './cms/site-origin';

export function isAllowedOrigin(request: Request): boolean {
    const origin = request.headers.get('origin');
    if (!origin || origin === 'null' || request.headers.get('sec-fetch-site') === 'cross-site') return false;
    const configured = siteOrigin(process.env.INDUS_SITE_URL?.trim());
    if (process.env.NODE_ENV === 'production') return !!configured && origin === configured.origin;
    try {
        const caller = new URL(origin);
        const target = new URL(request.url);
        const loopback = new Set(['localhost', '127.0.0.1', '[::1]']);
        if (loopback.has(target.hostname)) {
            return caller.origin === origin && caller.origin === target.origin && caller.protocol === 'http:';
        }
        return !!configured && origin === configured.origin;
    } catch { return false; }
}
